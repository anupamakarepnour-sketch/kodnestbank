const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token.' });
    req.user = user;
    next();
  });
};

// Signup
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Validate password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, balance: user.balance } });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Balance (Protected)
app.get('/api/balance', authenticateToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    res.json({ balance: user.balance });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Transfer (Protected)
app.post('/api/transfer', authenticateToken, async (req, res) => {
  try {
    const { receiverEmail, amount } = req.body;
    const senderId = req.user.id;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid transfer amount' });
    }

    const numericAmount = parseFloat(amount);

    if (isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ error: 'Transfer amount must be a positive number' });
    }
    
    if (receiverEmail === req.user.email) {
      return res.status(400).json({ error: 'Cannot transfer to yourself' });
    }

    // Start Prisma Transaction
    const result = await prisma.$transaction(async (prisma) => {
      // 1. Get sender
      const sender = await prisma.user.findUnique({ where: { id: senderId } });
      if (!sender) throw new Error('Sender not found');
      if (sender.balance < numericAmount) throw new Error('Insufficient balance');

      // 2. Get receiver
      const receiver = await prisma.user.findUnique({ where: { email: receiverEmail } });
      if (!receiver) throw new Error('Receiver not found');

      // 3. Deduct from sender
      const updatedSender = await prisma.user.update({
        where: { id: senderId },
        data: { balance: { decrement: numericAmount } }
      });

      // 4. Add to receiver
      const updatedReceiver = await prisma.user.update({
        where: { email: receiverEmail },
        data: { balance: { increment: numericAmount } }
      });

      return updatedSender;
    });

    res.json({ message: 'Transfer successful', balance: result.balance });

  } catch (error) {
    res.status(400).json({ error: error.message || 'Transfer failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
