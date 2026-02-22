import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000' });

const DashboardPage = () => {
    const [balance, setBalance] = useState(0);
    const [formData, setFormData] = useState({ receiverEmail: '', amount: '' });
    const [loading, setLoading] = useState(true);
    const [transferLoading, setTransferLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchBalance();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchBalance = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await api.get('/api/balance', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBalance(response.data.balance);
        } catch (err) {
            if (err.response?.status === 401 || err.response?.status === 403) {
                handleLogout();
            }
            setError('Failed to fetch balance');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleTransfer = async (e) => {
        e.preventDefault();
        setTransferLoading(true);
        setError('');
        setMessage('');
        try {
            const token = localStorage.getItem('token');
            const response = await api.post('/api/transfer', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBalance(response.data.balance);
            setMessage('Transfer successful!');
            setFormData({ receiverEmail: '', amount: '' });

            // Auto-hide success message
            setTimeout(() => setMessage(''), 4000);
        } catch (err) {
            setError(err.response?.data?.error || 'Transfer failed');
            setTimeout(() => setError(''), 4000);
        } finally {
            setTransferLoading(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen w-full">
            <div className="text-white/50 text-xl font-light animate-pulse">Loading workspace...</div>
        </div>
    );

    return (
        <div className="w-full max-w-lg p-10 glass-card relative z-10 m-4">
            {/* Decorative blurs */}
            <div className="absolute top-[-5%] right-[-5%] w-40 h-40 bg-emerald-500 rounded-full blur-[100px] -z-10 opacity-20 pointer-events-none"></div>
            <div className="absolute bottom-[-5%] left-[-5%] w-40 h-40 bg-blue-500 rounded-full blur-[100px] -z-10 opacity-20 pointer-events-none"></div>

            <div className="flex justify-between items-center mb-10">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
                    <p className="text-slate-400 text-sm">Welcome to your dashboard</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="text-sm border border-white/10 hover:bg-white/5 text-slate-300 px-4 py-2 rounded-xl transition-all"
                >
                    Sign out
                </button>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 mb-10 border border-white/5 shadow-inner backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-10 translate-x-10"></div>
                <p className="text-slate-400 text-sm mb-2 font-medium">Available Balance</p>
                <p className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
                    ${Number(balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <span>Transfer Funds</span>
                    <div className="h-px bg-white/10 flex-1 ml-4"></div>
                </h3>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-2xl mb-6 text-sm flex items-center gap-2 transition-all">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        {error}
                    </div>
                )}

                {message && (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-2xl mb-6 text-sm flex items-center gap-2 transition-all">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        {message}
                    </div>
                )}

                <form onSubmit={handleTransfer} className="flex flex-col gap-5">
                    <div className="relative">
                        <input
                            type="email" name="receiverEmail" placeholder="Recipient's Email Address" required
                            onChange={handleChange} value={formData.receiverEmail}
                            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all font-medium text-sm pl-11"
                        />
                        <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>

                    <div className="relative">
                        <input
                            type="number" name="amount" placeholder="0.00" required min="0.01" step="0.01"
                            onChange={handleChange} value={formData.amount}
                            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all font-medium text-sm pl-11"
                        />
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 font-bold">$</span>
                    </div>

                    <button
                        type="submit" disabled={transferLoading}
                        className="mt-4 bg-white text-slate-900 font-bold py-4 rounded-2xl hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:transform-none flex justify-center items-center gap-2"
                    >
                        {transferLoading ? (
                            <span className="animate-pulse">Processing Transfer...</span>
                        ) : (
                            <>
                                <span>Send Payment</span>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DashboardPage;
