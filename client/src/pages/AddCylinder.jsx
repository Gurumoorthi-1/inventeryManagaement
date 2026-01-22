import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Activity, AlertTriangle, CheckCircle, Save, Database, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCylinder } from '../hooks/useCylinder';
import { calculateHealthScore } from '../utils/predictionLogic';
import clsx from 'clsx';

const AddCylinder = () => {
    const navigate = useNavigate();
    const { addCylinder, addCylinders } = useCylinder();
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        cylinderId: '',
        pressure: '',
        temperature: '',
        leakage: 'None',
        valveCondition: 'Good',
        rustLevel: 'None',
        mfgDate: '',
        lastTested: '',
    });

    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);

    // Load draft
    React.useEffect(() => {
        const savedDraft = localStorage.getItem('cylinderDraft');
        if (savedDraft) setFormData(JSON.parse(savedDraft));
    }, []);

    const handleSaveDraft = () => {
        localStorage.setItem('cylinderDraft', JSON.stringify(formData));
        // Using a custom notification style instead of window.alert if possible, but keeping it simple for now
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePredict = (e) => {
        e.preventDefault();
        setLoading(true);
        setPrediction(null);

        setTimeout(() => {
            const result = calculateHealthScore(formData);
            setPrediction({
                status: result.status,
                score: result.score,
                message: result.message,
            });
            setLoading(false);

            const newCylinder = {
                serialNumber: formData.cylinderId,
                pressure: parseInt(formData.pressure),
                temperature: parseInt(formData.temperature),
                leakage: formData.leakage,
                valveCondition: formData.valveCondition,
                rustLevel: formData.rustLevel,
                mfgDate: formData.mfgDate,
                lastTested: formData.lastTested,
                status: result.status,
                predictionScore: result.score,
            };
            addCylinder(newCylinder);
            localStorage.removeItem('cylinderDraft');
        }, 1500);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target.result;
            const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
            if (lines.length < 2) return;

            const firstLine = lines[0];
            let delimiter = firstLine.includes(';') ? ';' : (firstLine.includes('\t') ? '\t' : ',');
            const headers = firstLine.split(delimiter).map(h => h.trim().toLowerCase());

            const newCylinders = [];
            for (let i = 1; i < lines.length; i++) {
                const values = lines[i].split(delimiter).map(v => v.trim());
                if (values.length < headers.length * 0.5) continue;

                const cylinder = {};
                headers.forEach((header, index) => {
                    let key = header;
                    if (key.includes('id')) key = 'id';
                    else if (key.includes('pressure')) key = 'pressure';
                    else if (key.includes('temp')) key = 'temperature';
                    else if (key.includes('leak')) key = 'leakage';
                    else if (key.includes('valve')) key = 'valveCondition';
                    else if (key.includes('rust')) key = 'rustLevel';
                    cylinder[key] = values[index];
                });

                const finalId = cylinder.id || cylinder.cylinderId || values[0];
                if (!finalId) continue;
                cylinder.id = finalId;

                const result = calculateHealthScore(cylinder);
                cylinder.status = result.status;
                cylinder.predictionScore = result.score;
                newCylinders.push(cylinder);
            }

            if (newCylinders.length > 0) {
                addCylinders(newCylinders);
                navigate('/cylinders');
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">Diagnostic Scan</h1>
                    <p className="text-slate-500 font-medium">Capture data points for instant AI-driven health assessment.</p>
                </div>

                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass p-1.5 rounded-2xl flex items-center shadow-lg shadow-slate-100"
                >
                    <input type="file" ref={fileInputRef} className="hidden" accept=".csv" onChange={handleFileUpload} />
                    <button
                        onClick={() => fileInputRef.current.click()}
                        className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-bold text-sm"
                    >
                        <Upload size={18} />
                        <span>Batch Import CSV</span>
                    </button>
                    <div className="px-4 text-xs font-bold text-slate-400 uppercase tracking-widest hidden sm:block">
                        Proprietary Format
                    </div>
                </motion.div>
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
                {/* Form Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="xl:col-span-2 card-premium p-8"
                >
                    <div className="flex items-center gap-3 mb-8 border-b border-slate-50 pb-6">
                        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                            <Activity size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Manual Entry Interface</h2>
                            <p className="text-sm font-medium text-slate-500">Precision data entry for single unit analysis</p>
                        </div>
                    </div>

                    <form onSubmit={handlePredict} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            <InputField label="Cylinder Identity" name="cylinderId" value={formData.cylinderId} onChange={handleChange} placeholder="O2-UNIT-XXXX" required />
                            <InputField label="Pressure (PSI)" name="pressure" type="number" value={formData.pressure} onChange={handleChange} placeholder="2000" required />
                            <InputField label="Temperature (°C)" name="temperature" type="number" value={formData.temperature} onChange={handleChange} placeholder="25" required />

                            <SelectField label="Leakage Intensity" name="leakage" value={formData.leakage} onChange={handleChange}>
                                <option value="None">Zero Leakage</option>
                                <option value="Minor">Minor Trace</option>
                                <option value="Major">Critical Leak</option>
                            </SelectField>

                            <SelectField label="Valve Integrity" name="valveCondition" value={formData.valveCondition} onChange={handleChange}>
                                <option value="Good">Optimal</option>
                                <option value="Worn">Worn / Degraded</option>
                                <option value="Damaged">Critical Damage</option>
                            </SelectField>

                            <SelectField label="Corrosion Level" name="rustLevel" value={formData.rustLevel} onChange={handleChange}>
                                <option value="None">No Corrosion</option>
                                <option value="Low">Surface Oxidation</option>
                                <option value="Medium">Moderate Pitting</option>
                                <option value="High">Deep Structural Rust</option>
                            </SelectField>

                            <InputField label="Manufacturing Date" name="mfgDate" type="date" value={formData.mfgDate} onChange={handleChange} required />
                            <InputField label="Certification Date" name="lastTested" type="date" value={formData.lastTested} onChange={handleChange} required />
                        </div>

                        <div className="flex items-center gap-4 pt-6">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={loading}
                                className="flex-1 btn-premium py-4 text-lg flex items-center justify-center gap-3"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Analyzing Matrix...</span>
                                    </>
                                ) : (
                                    <>
                                        <Database size={22} fill="currentColor" />
                                        <span>Execute Diagnostic</span>
                                    </>
                                )}
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.02, backgroundColor: '#f1f5f9' }}
                                whileTap={{ scale: 0.98 }}
                                type="button"
                                onClick={handleSaveDraft}
                                className="px-8 py-4 bg-slate-50 text-slate-600 rounded-xl transition-all font-bold flex items-center gap-2 border border-slate-100"
                            >
                                <Save size={20} />
                                <span>Save Draft</span>
                            </motion.button>
                        </div>
                    </form>
                </motion.div>

                {/* Prediction Result Section */}
                <div className="xl:col-span-1 h-full">
                    <AnimatePresence mode="wait">
                        {prediction ? (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className={clsx(
                                    "card-premium h-full flex flex-col items-center justify-center text-center p-10 relative overflow-hidden group",
                                    prediction.status === 'Safe' ? "bg-emerald-50/50 border-emerald-100" : "bg-rose-50/50 border-rose-100"
                                )}
                            >
                                <div className={clsx(
                                    "w-28 h-28 rounded-3xl flex items-center justify-center mb-8 shadow-2xl transition-transform duration-700 group-hover:rotate-12",
                                    prediction.status === 'Safe' ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-rose-500 text-white shadow-rose-200"
                                )}>
                                    {prediction.status === 'Safe' ? <CheckCircle size={56} /> : <AlertTriangle size={56} />}
                                </div>

                                <h3 className={clsx(
                                    "text-3xl font-black mb-3 tracking-tight",
                                    prediction.status === 'Safe' ? "text-emerald-900" : "text-rose-900"
                                )}>
                                    {prediction.status.toUpperCase()}
                                </h3>

                                <p className={clsx(
                                    "text-md font-bold mb-10 leading-relaxed max-w-xs",
                                    prediction.status === 'Safe' ? "text-emerald-700/80" : "text-rose-700/80"
                                )}>
                                    {prediction.message}
                                </p>

                                <div className="w-full glass bg-white/60 p-6 rounded-2xl mb-10">
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Confidence Index</p>
                                    <div className="text-5xl font-black text-slate-900 tracking-tighter">{(prediction.score * 100).toFixed(0)}<span className="text-2xl text-slate-400">%</span></div>
                                </div>

                                <motion.button
                                    whileHover={{ x: 5 }}
                                    onClick={() => navigate('/cylinders')}
                                    className="flex items-center gap-2 font-black text-slate-900 uppercase tracking-widest hover:text-indigo-600 transition-colors"
                                >
                                    <span>Detailed Report</span>
                                    <ArrowRight size={20} />
                                </motion.button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full glass border-2 border-dashed border-slate-200 p-10 flex flex-col items-center justify-center text-center rounded-3xl"
                            >
                                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
                                    <Activity size={40} className="animate-pulse" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">Awaiting Telemetry</h3>
                                <p className="text-slate-400 font-medium max-w-[200px]">
                                    Input cylinder specifications to initialize the diagnostic pipeline.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const InputField = ({ label, ...props }) => (
    <div className="space-y-2 group">
        <label className="text-xs font-black text-slate-400 uppercase tracking-widest block ml-1 group-focus-within:text-indigo-600 transition-colors">{label}</label>
        <input
            {...props}
            className="w-full px-5 py-3.5 bg-slate-50 rounded-xl border border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50/50 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
        />
    </div>
);

const SelectField = ({ label, children, ...props }) => (
    <div className="space-y-2 group">
        <label className="text-xs font-black text-slate-400 uppercase tracking-widest block ml-1 group-focus-within:text-indigo-600 transition-colors">{label}</label>
        <select
            {...props}
            className="w-full px-5 py-3.5 bg-slate-50 rounded-xl border border-transparent focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50/50 outline-none transition-all font-bold text-slate-700 cursor-pointer appearance-none"
        >
            {children}
        </select>
    </div>
);

export default AddCylinder;
