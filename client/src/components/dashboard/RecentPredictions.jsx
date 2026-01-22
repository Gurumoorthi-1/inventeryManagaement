import React from 'react';
import { CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const RecentPredictions = ({ cylinders }) => {
    return (
        <div className="card-premium h-full flex flex-col p-0 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-900 tracking-tight">Recent Insights</h3>
                <Link to="/cylinders" className="text-sm text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1 group">
                    <span>View All</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[400px]">
                {cylinders.length === 0 ? (
                    <div className="p-10 text-center text-slate-400 font-medium">No recent analysis found.</div>
                ) : (
                    <div className="divide-y divide-slate-50">
                        {cylinders.map((cylinder, idx) => (
                            <motion.div
                                key={cylinder.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link
                                    to={`/cylinders/${cylinder.id}`}
                                    className="px-8 py-5 flex items-center justify-between hover:bg-slate-50 transition-all duration-300 group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={clsx(
                                            'w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110',
                                            cylinder.status === 'Safe' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                                        )}>
                                            {cylinder.status === 'Safe' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{cylinder.id}</p>
                                            <p className="text-xs text-slate-500 font-semibold">{cylinder.lastTested}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={clsx(
                                            'inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest mb-1',
                                            cylinder.status === 'Safe' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                                        )}>
                                            {cylinder.status}
                                        </span>
                                        <p className="text-[10px] items-center flex justify-end font-bold text-slate-400 uppercase tracking-tighter">
                                            Score {cylinder.predictionScore}
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecentPredictions;
