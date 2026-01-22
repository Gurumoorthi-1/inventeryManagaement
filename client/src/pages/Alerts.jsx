import React, { useState, useMemo } from 'react';
import { AlertTriangle, CheckCircle, Bell, X, ShieldAlert, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCylinder } from '../hooks/useCylinder';
import clsx from 'clsx';

const Alerts = () => {
    const { cylinders } = useCylinder();
    const [acknowledgedIds, setAcknowledgedIds] = useState(() => {
        const stored = localStorage.getItem('acknowledgedAlerts');
        return stored ? JSON.parse(stored) : [];
    });
    const [dismissedIds, setDismissedIds] = useState(() => {
        const stored = localStorage.getItem('dismissedAlerts');
        return stored ? JSON.parse(stored) : [];
    });

    // Synchronize with localStorage
    React.useEffect(() => {
        localStorage.setItem('acknowledgedAlerts', JSON.stringify(acknowledgedIds));
    }, [acknowledgedIds]);

    React.useEffect(() => {
        localStorage.setItem('dismissedAlerts', JSON.stringify(dismissedIds));
    }, [dismissedIds]);

    const alerts = useMemo(() => {
        return cylinders
            .filter(c => c.status === 'Defective')
            .map(c => ({
                id: c.id,
                message: `Unit ${c.id} failed structural integrity scans. Pressure anomaly: ${c.pressure} PSI.`,
                timestamp: c.lastTested || 'Recent',
                acknowledged: acknowledgedIds.includes(c.id),
                dismissed: dismissedIds.includes(c.id)
            }))
            .filter(a => !a.dismissed);
    }, [cylinders, acknowledgedIds, dismissedIds]);

    const handleAcknowledge = (id) => setAcknowledgedIds(prev => [...prev, id]);
    const handleDismiss = (id) => setDismissedIds(prev => [...prev, id]);

    const activeAlerts = alerts.filter(a => !a.acknowledged);
    const acknowledgedAlerts = alerts.filter(a => a.acknowledged);

    return (
        <div className="max-w-5xl mx-auto space-y-10 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2 flex items-center gap-3">
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                        >
                            <Bell className="text-indigo-600" size={32} />
                        </motion.div>
                        Security <span className="text-gradient">Alerts</span>
                    </h1>
                    <p className="text-slate-500 font-medium">Real-time anomaly detection and inventory safety monitoring.</p>
                </div>
                <div className="bg-rose-50 border border-rose-100 px-6 py-2 rounded-2xl flex items-center gap-2">
                    <ShieldAlert size={18} className="text-rose-600" />
                    <span className="text-rose-700 font-black text-sm uppercase tracking-widest">
                        {activeAlerts.length} Critical Event{activeAlerts.length !== 1 ? 's' : ''}
                    </span>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-12">
                {/* Active Alerts */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-6 bg-rose-500 rounded-full"></div>
                        <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest px-2">Active Intervention Required</h2>
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {activeAlerts.length > 0 ? (
                                activeAlerts.map((alert) => (
                                    <motion.div
                                        key={alert.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9, x: 20 }}
                                        className="card-premium border-l-8 border-rose-500 flex flex-col md:flex-row items-center gap-6 p-6 group"
                                    >
                                        <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-rose-200 shrink-0 group-hover:scale-110 transition-transform">
                                            <AlertTriangle size={32} />
                                        </div>
                                        <div className="flex-1 text-center md:text-left">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Critical Defect: {alert.id}</h3>
                                                <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-lg">{alert.timestamp}</span>
                                            </div>
                                            <p className="text-slate-600 font-bold leading-relaxed">{alert.message}</p>
                                        </div>
                                        <div className="flex md:flex-col gap-2 w-full md:w-auto shrink-0">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleAcknowledge(alert.id)}
                                                className="flex-1 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-black text-xs uppercase tracking-widest"
                                            >
                                                Acknowledge
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleDismiss(alert.id)}
                                                className="px-6 py-3 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-rose-600 hover:border-rose-100 transition-all"
                                            >
                                                <span className="font-bold text-xs uppercase tracking-widest">Remove</span>
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="p-16 text-center glass rounded-3xl border-2 border-dashed border-slate-200"
                                >
                                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 mb-1">ALL SYSTEMS OPTIMAL</h3>
                                    <p className="text-slate-400 font-bold max-w-xs mx-auto">No pending security threats or equipment damage detected.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </section>

                {/* Acknowledged History */}
                {acknowledgedAlerts.length > 0 && (
                    <section className="space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-1 h-6 bg-slate-200 rounded-full"></div>
                            <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest px-2">Recently Resolved</h2>
                        </div>
                        <div className="glass rounded-3xl overflow-hidden divide-y divide-slate-50">
                            {acknowledgedAlerts.map((alert) => (
                                <motion.div
                                    key={alert.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="p-6 flex items-center justify-between hover:bg-white/40 transition-colors group"
                                >
                                    <div className="flex items-center gap-5">
                                        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                                            <CheckCircle size={20} />
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 uppercase tracking-tight group-hover:text-indigo-600 transition-colors">{alert.id}</p>
                                            <p className="text-xs font-bold text-slate-400">{alert.message}</p>
                                        </div>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.1, color: '#f43f5e' }}
                                        onClick={() => handleDismiss(alert.id)}
                                        className="p-2 text-slate-300"
                                    >
                                        <X size={20} />
                                    </motion.button>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default Alerts;
