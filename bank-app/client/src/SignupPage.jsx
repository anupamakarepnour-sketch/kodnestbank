import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000' });

const SignupPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match');
        }

        setLoading(true);
        setError(null);
        try {
            await api.post('/api/signup', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md p-10 glass-card relative">
            <div className="absolute top-[-20px] right-[-30px] w-32 h-32 bg-purple-500 rounded-full blur-[90px] -z-10 opacity-30 pointer-events-none"></div>

            <h2 className="text-3xl font-bold mb-2 tracking-tight">Create Account</h2>
            <p className="text-slate-400 mb-8 text-sm">Join Kodbank to start managing your assets.</p>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl mb-6 text-sm backdrop-blur-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                    type="text" name="name" placeholder="Full Name" required
                    onChange={handleChange} value={formData.name}
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                />
                <input
                    type="email" name="email" placeholder="Email Address" required
                    onChange={handleChange} value={formData.email}
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                />
                <input
                    type="password" name="password" placeholder="Password" required
                    onChange={handleChange} value={formData.password}
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                />
                <input
                    type="password" name="confirmPassword" placeholder="Confirm Password" required
                    onChange={handleChange} value={formData.confirmPassword}
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-purple-400/50 focus:bg-white/10 transition-all font-medium text-sm"
                />

                <button
                    type="submit" disabled={loading}
                    className="mt-4 bg-white text-slate-900 font-bold py-4 rounded-2xl hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
                >
                    {loading ? 'Setting up...' : 'Create Account'}
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-400">
                Already have an account? <Link to="/login" className="text-white font-semibold hover:text-purple-300 transition-colors">Sign In</Link>
            </p>
        </div>
    );
};

export default SignupPage;
