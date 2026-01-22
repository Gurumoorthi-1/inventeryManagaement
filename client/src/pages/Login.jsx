import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Activity, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const result = await login(username, password);
            if (result.success) {
                toast.success('Access Granted');
                navigate('/dashboard');
            } else {
                setError(result.message || 'Authentication credentials rejected.');
                setIsLoading(false);
            }
        } catch (err) {
            setError('System communication failure. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative bg-slate-950 overflow-hidden font-outfit">
            {/* Immersive Background */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center grayscale opacity-20"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/90 via-slate-950/95 to-slate-950/90" />

                {/* Dynamic Ambient Glows */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 15, repeat: Infinity, delay: 2 }}
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[150px] rounded-full"
                />
            </div>

            <div className="relative z-10 w-full max-w-lg px-6">
                <div className="glass-dark p-10 md:p-14 rounded-[40px] shadow-2xl border border-white/5 relative overflow-hidden group">
                    {/* Interior Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl -z-10" />

                    <header className="text-center mb-10">
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: 5 }}
                            className="inline-flex w-20 h-20 bg-indigo-600 rounded-3xl items-center justify-center shadow-2xl shadow-indigo-500/30 mb-8"
                        >
                            <Activity className="text-white" size={40} />
                        </motion.div>
                        <h1 className="text-4xl font-black text-white tracking-tighter mb-3">SYSTEM ACCESS</h1>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">Proprietary Diagnostic Pipeline</p>
                    </header>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-rose-500/10 border border-rose-500/20 py-4 px-6 rounded-2xl mb-8 flex items-center gap-3"
                        >
                            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                            <p className="text-rose-200 text-sm font-bold tracking-tight">{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Operator Identity</label>
                            <div className="relative group/field">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-indigo-400 transition-colors" size={20} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-14 pr-6 py-4 bg-slate-900/50 border border-white/5 rounded-2xl focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-white font-bold placeholder:text-slate-700"
                                    placeholder="Enter username..."
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Encrypted Access Key</label>
                            <div className="relative group/field">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-indigo-400 transition-colors" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-14 pr-6 py-4 bg-slate-900/50 border border-white/5 rounded-2xl focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-white font-bold placeholder:text-slate-700"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: '#4f46e5' }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 group/btn"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Authentication</span>
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <footer className="mt-12 pt-8 border-t border-white/5 text-center">
                        <p className="text-slate-500 text-sm font-bold">
                            Level 5 clearance required.{' '}
                            <Link to="/register" className="text-indigo-400 hover:text-indigo-300 ml-1 transition-colors">
                                Register credentials
                            </Link>
                        </p>
                    </footer>
                </div>

                <div className="mt-10 flex items-center justify-center gap-2 text-slate-500/60 uppercase text-[9px] font-black tracking-[0.3em]">
                    <ShieldCheck size={14} />
                    <span className='text-white-300'>End-to-End Encrypted Monitoring</span>
                </div>
            </div>
        </div>
    );
};

export default Login;
