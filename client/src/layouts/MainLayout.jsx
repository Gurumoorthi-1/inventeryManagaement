import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, AlertTriangle, LogOut, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { useAuth } from '../hooks/useAuth';

const SidebarItem = ({ to, icon: Icon, label }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link to={to}>
            <motion.div
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                className={clsx(
                    'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group',
                    isActive
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
                )}
            >
                {isActive && (
                    <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-indigo-600 -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                )}
                <Icon size={20} className={clsx(isActive ? "text-white" : "group-hover:text-indigo-600 transition-colors")} />
                <span className="font-semibold">{label}</span>
            </motion.div>
        </Link>
    );
};

const MainLayout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar Desktop */}
            <aside className="w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200 hidden md:flex flex-col relative z-20">
                <div className="p-8">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3"
                    >
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200 animate-float">
                            O2
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-gradient">OxyTrack</span>
                    </motion.div>
                </div>

                <nav className="flex-1 px-4 py-2 space-y-2">
                    <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                    <SidebarItem to="/add-cylinder" icon={PlusCircle} label="Add Cylinder" />
                    <SidebarItem to="/cylinders" icon={List} label="Inventory" />
                    <SidebarItem to="/alerts" icon={AlertTriangle} label="Smart Alerts" />
                </nav>

                <div className="p-6">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-slate-600 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-all duration-300"
                    >
                        <LogOut size={20} />
                        <span className="font-semibold">Logout</span>
                    </motion.button>
                </div>
            </aside>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 left-0 w-72 bg-white z-40 md:hidden p-6 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">O2</div>
                                    <span className="text-xl font-bold text-gradient">OxyTrack</span>
                                </div>
                                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="flex-1 space-y-2">
                                <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                                <SidebarItem to="/add-cylinder" icon={PlusCircle} label="Add Cylinder" />
                                <SidebarItem to="/cylinders" icon={List} label="Inventory" />
                                <SidebarItem to="/alerts" icon={AlertTriangle} label="Smart Alerts" />
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                <header className="md:hidden bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">O2</div>
                        <span className="text-xl font-bold text-gradient">OxyTrack</span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg">
                        <Menu size={24} />
                    </button>
                </header>

                <main className="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth-touch">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
