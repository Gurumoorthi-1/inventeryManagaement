import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const StatsCard = ({ title, value, icon: Icon, color, link }) => {
    const colorClasses = {
        blue: 'bg-indigo-50 text-indigo-600 shadow-indigo-100',
        red: 'bg-rose-50 text-rose-600 shadow-rose-100',
        green: 'bg-emerald-50 text-emerald-600 shadow-emerald-100',
    };

    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="card-premium flex flex-col justify-between h-full group"
        >
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-sm font-semibold text-slate-500 mb-1 uppercase tracking-wider">{title}</p>
                    <h3 className="text-4xl font-bold text-slate-900 tracking-tight">{value}</h3>
                </div>
                <div className={clsx(
                    'p-4 rounded-2xl shadow-inner transition-transform duration-500 group-hover:rotate-6',
                    colorClasses[color] || colorClasses.blue
                )}>
                    <Icon size={28} />
                </div>
            </div>

            {link && (
                <div className="mt-auto border-t border-slate-100 pt-4">
                    <Link
                        to={link}
                        className="flex items-center gap-2 text-sm font-bold text-indigo-600 group-hover:gap-3 transition-all duration-300"
                    >
                        <span>Analyze Details</span>
                        <ArrowRight size={16} />
                    </Link>
                </div>
            )}
        </motion.div>
    );
};

export default StatsCard;
