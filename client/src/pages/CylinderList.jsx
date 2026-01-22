import React, { useState, useEffect } from 'react';
import { Search, Filter, Eye, Trash2, ChevronLeft, ChevronRight, FileText, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCylinder } from '../hooks/useCylinder';
import clsx from 'clsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const CylinderList = () => {
    const { cylinders, deleteCylinder } = useCylinder();
    const location = useLocation();

    // Initialize filter from URL if present
    const getInitialFilter = () => {
        const params = new URLSearchParams(location.search);
        const status = params.get('status');
        return status || 'All';
    };

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState(getInitialFilter());
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Update filter if URL changes
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const status = params.get('status');
        if (status) {
            setFilterStatus(status);
        } else if (location.search === '') {
            setFilterStatus('All');
        }
    }, [location.search]);

    const handleDelete = async (id) => {
        if (window.confirm(`Are you sure you want to delete cylinder ${id}?`)) {
            const result = await deleteCylinder(id);
            if (result.success) {
                // Handled by context
            }
        }
    };

    // Filter Logic
    const filteredCylinders = cylinders.filter(cylinder => {
        const displayId = (cylinder.serialNumber || cylinder.id || '').toString();
        const matchesSearch = displayId.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'All' || cylinder.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    // Pagination Logic
    const totalPages = Math.ceil(filteredCylinders.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredCylinders.slice(startIndex, startIndex + itemsPerPage);

    // Export PDF Logic
    const handleExportPDF = () => {
        if (cylinders.length === 0) return;
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text('Inventory Report', 14, 22);
        const tableColumn = ["ID", "Pressure", "Temp", "Leakage", "Valve", "Status"];
        const tableRows = cylinders.map(c => [c.serialNumber || c.id, c.pressure, c.temperature, c.leakage, c.valveCondition, c.status]);
        autoTable(doc, { head: [tableColumn], body: tableRows, startY: 30, theme: 'striped' });
        doc.save('inventory_report.pdf');
    };

    return (
        <div className="space-y-8 pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-1">Inventory Management</h1>
                    <p className="text-slate-500 font-medium">Manage and monitor {cylinders.length} assets in real-time.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={handleExportPDF} className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-all font-bold text-sm shadow-sm">
                        <FileText size={18} />
                        <span>Export PDF</span>
                    </button>
                    <Link to="/add-cylinder" className="btn-premium flex items-center gap-2">
                        <Plus size={18} />
                        <span>Add New</span>
                    </Link>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="glass p-2 rounded-2xl flex flex-col sm:flex-row gap-2 items-center shadow-lg shadow-slate-100">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Quick search by ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-3 bg-transparent rounded-xl outline-none text-slate-700 font-medium placeholder:text-slate-400"
                    />
                </div>

                <div className="flex items-center gap-3 px-4 border-l border-slate-200 h-10 w-full sm:w-auto">
                    <Filter size={18} className="text-slate-400" />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-transparent border-none outline-none font-bold text-slate-700 text-sm cursor-pointer"
                    >
                        <option value="All">All Status</option>
                        <option value="Safe">Safe</option>
                        <option value="Defective">Defective</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card-premium p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Cylinder ID</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Pressure</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Temp</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            <AnimatePresence mode="popLayout">
                                {currentItems.map((cylinder, idx) => (
                                    <motion.tr
                                        key={cylinder.id}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2, delay: idx * 0.05 }}
                                        className="hover:bg-indigo-50/30 transition-colors group"
                                    >
                                        <td className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-tight group-hover:text-indigo-600 transition-colors">{cylinder.serialNumber || cylinder.id}</td>
                                        <td className="px-8 py-5 text-sm font-semibold text-slate-500">{cylinder.pressure} psi</td>
                                        <td className="px-8 py-5 text-sm font-semibold text-slate-500">{cylinder.temperature}°C</td>
                                        <td className="px-8 py-5">
                                            <span className={clsx(
                                                'inline-flex items-center px-4 py-1 rounded-xl text-xs font-bold uppercase tracking-widest',
                                                cylinder.status === 'Safe' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                                            )}>
                                                {cylinder.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link to={`/cylinders/${cylinder.id}`} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 rounded-xl transition-all">
                                                    <Eye size={20} />
                                                </Link>
                                                <button onClick={() => handleDelete(cylinder.id)} className="p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-all">
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-tight">
                        Page <span className="text-slate-900">{currentPage}</span> of {totalPages || 1}
                    </p>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CylinderList;
