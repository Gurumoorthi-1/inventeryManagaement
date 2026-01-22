import React from 'react';
import { Database, AlertTriangle, CheckCircle, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import StatsCard from '../components/dashboard/StatsCard';
import RecentPredictions from '../components/dashboard/RecentPredictions';
import { useCylinder } from '../hooks/useCylinder';

const Dashboard = () => {
    const { cylinders, getStats } = useCylinder();
    const stats = getStats();
    const recentCylinders = cylinders.slice(0, 5);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-10"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2 flex items-center gap-3">
                        <ShieldCheck className="text-indigo-600" size={36} />
                        <span>Cylinder <span className="text-gradient">Inventory</span></span>
                    </h1>
                    <p className="text-slate-500 font-medium">Monitoring {stats.total} cylinders across your facility.</p>
                </div>
                <Link to="/add-cylinder" className="btn-premium flex items-center gap-2 w-fit">
                    <Zap size={18} fill="currentColor" />
                    <span>Run New Analysis</span>
                </Link>
            </div>

            {/* Stats Grid */}
            <motion.div
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
                <motion.div variants={itemVariants}>
                    <StatsCard
                        title="Total Assets"
                        value={stats.total}
                        icon={Database}
                        color="blue"
                        link="/cylinders"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatsCard
                        title="Defects Noted"
                        value={stats.defective}
                        icon={AlertTriangle}
                        color="red"
                        link="/cylinders?status=Defective"
                    />
                </motion.div>
                <motion.div variants={itemVariants}>
                    <StatsCard
                        title="Safe Inventory"
                        value={stats.safe}
                        icon={CheckCircle}
                        color="green"
                        link="/cylinders?status=Safe"
                    />
                </motion.div>
            </motion.div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div variants={itemVariants}>
                    <RecentPredictions cylinders={recentCylinders} />
                </motion.div>

                <motion.div
                    variants={itemVariants}
                    className="card-premium h-full flex flex-col items-center justify-center text-center group"
                >
                    <div className="w-24 h-24 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-6 group-hover:rotate-12 transition-transform duration-500">
                        <Database size={48} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Data Management</h3>
                    <p className="text-slate-500 mb-8 max-w-xs leading-relaxed font-medium">
                        Seamlessly upload bulk data via CSV templates for instant analysis.
                    </p>
                    <Link to="/add-cylinder" className="btn-premium group-hover:scale-105 transition-transform">
                        Launch Batch Upload
                    </Link>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
