import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { CheckCircle, Lock, User, Activity, UserPlus, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (username.length < 3) {
            setError('Operational ID too short (Min 3)');
            setIsLoading(false);
            return;
        }
        if (password.length < 6) {
            setError('Access Key requires more entropy (Min 6)');
            setIsLoading(false);
            return;
        }

        try {
            const result = await register(username, password);
            if (result.success) {
                toast.success('Registration Successful - Proceed to Login');
                navigate('/login');
            } else {
                setError(result.message || 'Credential provisioning failed.');
                setIsLoading(false);
            }
        } catch (err) {
            setError('Database synchronization error. Retry required.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative bg-slate-950 overflow-hidden font-outfit">
            {/* Immersive Background */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center grayscale opacity-10"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/20 to-slate-950" />

                {/* Orbital Glows */}
                <motion.div
                    animate={{ x: [-20, 20, -20], y: [-20, 20, -20] }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-600/10 blur-[100px] rounded-full"
                />
            </div>

            <div className="relative z-10 w-full max-w-lg px-6">
                <div className="glass-dark p-10 md:p-14 rounded-[40px] shadow-2xl border border-white/5 relative overflow-hidden">
                    <header className="text-center mb-10">
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            className="inline-flex w-20 h-20 bg-emerald-600 rounded-3xl items-center justify-center shadow-2xl shadow-emerald-500/20 mb-8"
                        >
                            <UserPlus className="text-white" size={36} />
                        </motion.div>
                        <h1 className="text-4xl font-black text-white tracking-tighter mb-3">ENROLL OPERATOR</h1>
                        <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Provisioning Secure Node Access</p>
                    </header>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-rose-500/10 border border-rose-500/20 py-4 px-6 rounded-2xl mb-8 flex items-center gap-3"
                        >
                            <ShieldAlert className="text-rose-500" size={18} />
                            <p className="text-rose-200 text-sm font-bold tracking-tight">{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Assigned Username</label>
                            <div className="relative group/field">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-emerald-400 transition-colors" size={20} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-14 pr-6 py-4 bg-slate-950/80 border border-white/5 rounded-2xl focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-white font-bold placeholder:text-slate-800"
                                    placeholder="Min 3 characters"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Encrypted Access Key</label>
                            <div className="relative group/field">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-emerald-400 transition-colors" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-14 pr-6 py-4 bg-slate-950/80 border border-white/5 rounded-2xl focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all text-white font-bold placeholder:text-slate-800"
                                    placeholder="Min 6 characters"
                                    required
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: '#059669' }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-3"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Initiate Provisioning</span>
                                    <CheckCircle size={18} />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <footer className="mt-12 pt-8 border-t border-white/5 text-center">
                        <p className="text-slate-500 text-sm font-bold">
                            Operational clearance exists?{' '}
                            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 ml-1 transition-colors">
                                Authenticate here
                            </Link>
                        </p>
                    </footer>
                </div>

                <div className="mt-10 flex flex-col items-center gap-2 opacity-40">
                    <Activity className="text-slate-500" size={16} />
                    <span className="uppercase text-[8px] font-black tracking-[0.4em] text-slate-500">Security Node Activity: NOMINAL</span>
                </div>
            </div>
        </div>
    );
};

export default Register;
