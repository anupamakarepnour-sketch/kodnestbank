import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="w-full max-w-lg p-12 glass-card text-center relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[100px] -z-10 opacity-30 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-40 h-40 bg-blue-500 rounded-full blur-[120px] -z-10 opacity-40 pointer-events-none"></div>

            <h1 className="text-6xl font-black mb-6 tracking-tighter bg-gradient-to-r from-blue-200 via-indigo-300 to-purple-400 bg-clip-text text-transparent pb-1">
                Kodbank
            </h1>
            <p className="text-slate-300 mb-12 text-lg font-light leading-relaxed">
                Experience the premium standard of modern digital asset management. Minimalist by design, secure by nature.
            </p>

            <div className="flex flex-col gap-5 sm:flex-row justify-center">
                <Link
                    to="/signup"
                    className="flex-1 bg-white text-slate-900 font-semibold py-4 px-6 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:-translate-y-1 transition-all duration-300"
                >
                    Get Started
                </Link>
                <Link
                    to="/login"
                    className="flex-1 bg-white/5 border border-white/10 text-white font-semibold py-4 px-6 rounded-2xl hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
                >
                    Sign In
                </Link>
            </div>
        </div>
    );
};

export default LandingPage;
