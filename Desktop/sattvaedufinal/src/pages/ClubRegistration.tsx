import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { syncRegistrationDraft, finalizeRegistration, checkExistingRegistration } from '../lib/registrationService';

const ClubRegistration: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [draftId] = useState(() => `draft_${Math.random().toString(36).substr(2, 9)}`);

    const [formData, setFormData] = useState({
        institution: { name: '', type: '', location: '' },
        lead: { name: '', branch: '', uid: '' },
        coordinator: { name: '', department: '' },
        whySattva: '',
        agreed: false
    });

    const [delayExpiration, setDelayExpiration] = useState<Date | null>(null);
    const [isCheckingDelay, setIsCheckingDelay] = useState(false);

    // Sync draft to Firebase only when step changes (not on every keystroke)
    // This eliminates the lag caused by frequent Firestore writes
    useEffect(() => {
        const syncDraft = async () => {
            try {
                await syncRegistrationDraft(draftId, step, {
                    institution: formData.institution,
                    lead: formData.lead,
                    coordinator: formData.coordinator,
                    whySattva: formData.whySattva,
                    completed: false
                });
            } catch (err) {
                console.error("Draft sync failed", err);
            }
        };
        syncDraft();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [step, draftId]);

    // Check for 3-day delay when institution name changes
    useEffect(() => {
        if (formData.institution.name && formData.institution.type === 'College') {
            const check = async () => {
                setIsCheckingDelay(true);
                const result = await checkExistingRegistration(formData.institution.name);
                if (result.exists) {
                    setDelayExpiration(result.expiresAt || null);
                } else {
                    setDelayExpiration(null);
                }
                setIsCheckingDelay(false);
            };
            const timer = setTimeout(check, 1000);
            return () => clearTimeout(timer);
        }
    }, [formData.institution.name, formData.institution.type]);

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);


    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            // First sync the final form data
            await syncRegistrationDraft(draftId, step, {
                institution: formData.institution,
                lead: formData.lead,
                coordinator: formData.coordinator,
                whySattva: formData.whySattva,
                completed: false
            });
            // Then finalize
            await finalizeRegistration(draftId);
            setTimeout(() => navigate('/sattva-club'), 2000);
        } catch (err) {
            console.error('Finalization failed:', err);
            alert('Registration failed. Please try again.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020202] text-white flex items-center justify-center p-6 relative overflow-hidden selection:bg-green-500">
            {/* Liquid Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-green-500/20 rounded-full blur-[60px] sm:blur-[120px] animate-pulse will-change-transform" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-500/20 rounded-full blur-[60px] sm:blur-[120px] will-change-transform" />
                <svg className="hidden">
                    <filter id="liquid-glass">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" result="goo" />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </svg>
            </div>

            {/* Liquid Glass Container */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-2xl px-2 sm:px-0"
            >
                <div className="backdrop-blur-[40px] sm:backdrop-blur-[80px] bg-white/[0.03] border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 via-emerald-400 to-blue-500 opacity-50" />

                    {/* Header */}
                    <div className="mb-12">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <h1 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase italic">Register <span className="text-green-500">Hub.</span></h1>
                                <p className="text-gray-500 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Legal Identity & Presence Protocol</p>
                            </div>
                            <div className="text-right">
                                <span className="text-2xl font-black text-white/10">0{step} / 05</span>
                            </div>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-green-500"
                                initial={{ width: '0%' }}
                                animate={{ width: `${(step / 5) * 100}%` }}
                            />
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2">
                                    <h2 className="text-xl font-bold uppercase tracking-wider">Institution Protocol</h2>
                                    <p className="text-gray-400 text-sm">Validating the sanctuary location.</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 transition-colors group-focus-within:text-green-500">Institution Name</label>
                                        <input
                                            type="text"
                                            value={formData.institution.name}
                                            onChange={e => setFormData({ ...formData, institution: { ...formData.institution, name: e.target.value } })}
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 focus:bg-white/[0.05] transition-all font-medium"
                                            placeholder="e.g. Sattva University"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Type</label>
                                            <select
                                                value={formData.institution.type}
                                                onChange={e => setFormData({ ...formData, institution: { ...formData.institution, type: e.target.value } })}
                                                className="w-full bg-[#0A0A0A] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 appearance-none font-medium text-white text-sm sm:text-base"
                                            >
                                                <option value="">Select Type</option>
                                                <option value="College">College</option>
                                                <option value="School">School</option>
                                                <option value="Foundation">Foundation</option>
                                            </select>
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Location</label>
                                            <input
                                                type="text"
                                                value={formData.institution.location}
                                                onChange={e => setFormData({ ...formData, institution: { ...formData.institution, location: e.target.value } })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium text-sm sm:text-base"
                                                placeholder="City, State"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={handleNext}
                                    disabled={!formData.institution.name || !formData.institution.type || !!delayExpiration || isCheckingDelay}
                                    className="w-full py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-green-500 transition-all disabled:opacity-20 disabled:pointer-events-none"
                                >
                                    {isCheckingDelay ? 'Checking...' : delayExpiration ? 'Processing (3 Days Delay)' : 'Define Identity'}
                                </button>
                                {delayExpiration && (
                                    <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest text-center mt-4">
                                        An application from this institution is already being processed. <br />
                                        You can apply again after {delayExpiration.toLocaleDateString()}.
                                    </p>
                                )}
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2">
                                    <h2 className="text-xl font-bold uppercase tracking-wider">Lead Identifier</h2>
                                    <p className="text-gray-400 text-sm">The student driving the presence revolution.</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.lead.name}
                                            onChange={e => setFormData({ ...formData, lead: { ...formData.lead, name: e.target.value } })}
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium"
                                            placeholder="Student Leader Name"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Branch / Grade</label>
                                            <input
                                                type="text"
                                                value={formData.lead.branch}
                                                onChange={e => setFormData({ ...formData, lead: { ...formData.lead, branch: e.target.value } })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium text-sm"
                                                placeholder="Dept / Class"
                                            />
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Student UID</label>
                                            <input
                                                type="text"
                                                value={formData.lead.uid}
                                                onChange={e => setFormData({ ...formData, lead: { ...formData.lead, uid: e.target.value } })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium text-sm"
                                                placeholder="ID Number"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={handleBack} className="px-8 py-5 border border-white/10 rounded-2xl hover:bg-white/5 uppercase text-[10px] font-black tracking-widest transition-all">Back</button>
                                    <button onClick={handleNext} disabled={!formData.lead.name || !formData.lead.uid} className="flex-grow py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-green-500 transition-all disabled:opacity-20 disabled:pointer-events-none">Verify Lead</button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2">
                                    <h2 className="text-xl font-bold uppercase tracking-wider">Coordinator Bond</h2>
                                    <p className="text-gray-400 text-sm">Faculty oversight and support framework.</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Coordinator Name</label>
                                        <input
                                            type="text"
                                            value={formData.coordinator.name}
                                            onChange={e => setFormData({ ...formData, coordinator: { ...formData.coordinator, name: e.target.value } })}
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium"
                                            placeholder="Prof. / Dr. Name"
                                        />
                                    </div>
                                    <div className="group">
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Department</label>
                                        <input
                                            type="text"
                                            value={formData.coordinator.department}
                                            onChange={e => setFormData({ ...formData, coordinator: { ...formData.coordinator, department: e.target.value } })}
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium"
                                            placeholder="Faculty Department"
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={handleBack} className="px-8 py-5 border border-white/10 rounded-2xl hover:bg-white/5 uppercase text-[10px] font-black tracking-widest transition-all">Back</button>
                                    <button onClick={handleNext} disabled={!formData.coordinator.name} className="flex-grow py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-green-500 transition-all disabled:opacity-20 disabled:pointer-events-none">Seal Bond</button>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2">
                                    <h2 className="text-xl font-bold uppercase tracking-wider">Vision Protocol</h2>
                                    <p className="text-gray-400 text-sm">Why is your institution choosing Sattva?</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Why Sattva?</label>
                                        <textarea
                                            value={formData.whySattva}
                                            onChange={e => setFormData({ ...formData, whySattva: e.target.value })}
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium min-h-[150px] resize-none"
                                            placeholder="Share your institution's journey and why you want to establish this hub..."
                                        />
                                        <p className="text-[10px] text-gray-600 mt-2 uppercase tracking-widest">Only the most passionate applications are selected.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button onClick={handleBack} className="px-8 py-5 border border-white/10 rounded-2xl hover:bg-white/5 uppercase text-[10px] font-black tracking-widest transition-all">Back</button>
                                    <button onClick={handleNext} disabled={formData.whySattva.length < 20} className="flex-grow py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-green-500 transition-all disabled:opacity-20 disabled:pointer-events-none">Submit Vision</button>
                                </div>
                            </motion.div>
                        )}


                        {step === 5 && (
                            <motion.div
                                key="step5"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2">
                                    <h2 className="text-xl font-bold uppercase tracking-wider">Legal Seal</h2>
                                    <p className="text-gray-400 text-sm">Finalizing the commitment to student wellbeing.</p>
                                </div>

                                <div className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 space-y-6">
                                    <div className="flex items-start gap-4">
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, agreed: !formData.agreed })}
                                            className={`mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${formData.agreed
                                                ? 'bg-green-500 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]'
                                                : 'border-white/20 bg-white/5 hover:border-green-500/50'
                                                }`}
                                        >
                                            {formData.agreed && (
                                                <motion.span
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="material-icons text-black text-lg font-bold"
                                                >check</motion.span>
                                            )}
                                        </button>
                                        <p className="text-xs text-gray-500 leading-relaxed uppercase tracking-wider cursor-pointer" onClick={() => setFormData({ ...formData, agreed: !formData.agreed })}>
                                            I confirm that all details provided are accurate and the institution supports the establishment of the Sattva Student Wellbeing Hub. I acknowledge that all steps have been recorded for <span className="text-white">legal compliance</span> and verification.
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4 py-4 border-t border-white/5 font-mono text-[9px] text-gray-700 uppercase tracking-widest">
                                        <span className="material-icons text-xs">fingerprint</span>
                                        SECURE RECORDING ACTIVE: {new Date().toISOString().split('T')[0]}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button onClick={handleBack} className="px-8 py-5 border border-white/10 rounded-2xl hover:bg-white/5 uppercase text-[10px] font-black tracking-widest transition-all">Back</button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={!formData.agreed || isSubmitting}
                                        className="flex-grow py-5 bg-green-500 text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-white transition-all disabled:opacity-20 disabled:pointer-events-none"
                                    >
                                        {isSubmitting ? 'Finalizing...' : 'FINAL SUBMISSION'}
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="mt-8 flex justify-center gap-4 opacity-20 hover:opacity-100 transition-opacity">
                    <img src="/logo.png" alt="Sattva" className="w-10 h-10 object-contain grayscale" />
                    <div className="text-[10px] font-black text-white/50 uppercase tracking-[0.4em] text-center">
                        SECURE HUB IDENTITY <br /> PROTOCOL v4.0
                    </div>
                </div>
            </motion.div>

            <style>{`
                @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
                
                body {
                    background-color: #020202;
                }

                input, select {
                    background: transparent;
                }

                input::placeholder {
                    color: rgba(255,255,255,0.1);
                }

                @font-face {
                    font-family: 'Outfit';
                    src: url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
                }

                * {
                    font-family: 'Outfit', sans-serif;
                }
            `}</style>
        </div>
    );
};

export default ClubRegistration;
