# Kodbank App Development Plan

## Phase 1: Planning & Setup
- [x] Create project structure (`server` and `client` folders)
- [x] Define development plan (this file)
- [ ] Initialize backend (`npm init -y`, install dependencies)

## Phase 2: Backend Development (Node.js/Express)
- [ ] Initialize Prisma with PostgreSQL
- [ ] Configure `.env` for local PostgreSQL connection, to be swapped for Aiven later
- [ ] Define Prisma `User` schema (id, name, email, password, balance=10000, createdAt)
- [ ] Run initial local database migration (`npx prisma migrate dev`)
- [ ] Create basic Express server on port 5000 with CORS and express.json
- [ ] Implement Auth Routes (`/api/signup`, `/api/login`) with bcrypt and JWT
- [ ] Implement Auth Middleware (verify JWT)
- [ ] Implement Protected Routes (`/api/balance`, `/api/transfer`)
- [ ] Test API locally to ensure no errors

## Phase 3: Frontend Setup (React/Vite)
- [ ] Initialize Vite React app in `client` folder
- [ ] Clear boilerplate, install `react-router-dom`, `axios`
- [ ] Install and configure TailwindCSS (with glassmorphism utilities)
- [ ] Set up basic API configuration (Axios baseURL: `http://localhost:5000`)

## Phase 4: Frontend Implementation
- [ ] Build Glassmorphism Design System (css variables, common classes)
- [ ] Implement Landing Page (`/`)
- [ ] Implement Registration Page (`/signup`)
- [ ] Implement Login Page (`/login`)
- [ ] Implement Protected Route Wrapper
- [ ] Implement Dashboard (`/dashboard`) with balance display and transfer form
- [ ] Connect Authentication State to LocalStorage

## Phase 5: Verification & Cloud Transition
- [ ] Verify Full App End-to-End Locally
- [ ] Provide instructions for transitioning `.env` to Aiven Cloud Database URL
