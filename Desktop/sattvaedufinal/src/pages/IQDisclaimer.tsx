import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TOTAL_QUESTION_BANK } from '../lib/iqQuestions';

export default function IQDisclaimer() {
    const navigate = useNavigate();
    const [agreed, setAgreed] = useState(false);

    const handleProceed = () => {
        if (agreed) {
            sessionStorage.setItem('iqDisclaimerAccepted', 'true');
            navigate('/iq-test');
        }
    };

    const domains = [
        { icon: 'grid_view', name: 'Pattern Recognition', desc: 'Sequences & series', color: '#8b5cf6' },
        { icon: 'psychology', name: 'Logical Reasoning', desc: 'Deduction & analysis', color: '#3b82f6' },
        { icon: 'calculate', name: 'Numerical Ability', desc: 'Math & computation', color: '#10b981' },
        { icon: 'view_in_ar', name: 'Spatial Reasoning', desc: 'Shapes & dimensions', color: '#f59e0b' },
        { icon: 'menu_book', name: 'Verbal Intelligence', desc: 'Words & meaning', color: '#ec4899' },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4"
            style={{ background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)' }}
        >
            {/* Animated background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div className="absolute w-[600px] h-[600px] rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)', top: '-20%', right: '-10%' }}
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div className="absolute w-[400px] h-[400px] rounded-full opacity-15"
                    style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)', bottom: '-10%', left: '-5%' }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
                />
            </div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                className="relative z-10 max-w-2xl w-full"
            >
                <div className="rounded-3xl overflow-hidden"
                    style={{
                        background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
                        backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
                    }}
                >
                    {/* Header */}
                    <div className="relative p-6 sm:p-8 overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(59,130,246,0.15) 50%, rgba(236,72,153,0.1) 100%)',
                            borderBottom: '1px solid rgba(255,255,255,0.08)',
                        }}
                    >
                        <div className="relative">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(139,92,246,0.3) 0%, rgba(99,102,241,0.2) 100%)',
                                        border: '1px solid rgba(139,92,246,0.3)',
                                        boxShadow: '0 0 30px rgba(139,92,246,0.2)',
                                    }}
                                >
                                    <span className="material-icons text-3xl text-violet-300">psychology</span>
                                </div>
                                <div>
                                    <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">IQ Assessment</h1>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                                        style={{ background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.3)', color: '#fcd34d' }}
                                    >
                                        <span className="material-icons text-[10px]">science</span>
                                        Beta · {TOTAL_QUESTION_BANK} Question Bank
                                    </span>
                                </div>
                            </div>
                            <p className="text-white/40 text-sm leading-relaxed">
                                A cognitive assessment inspired by NIMHANS (National Institute of Mental Health and Neurosciences, India) research methodologies. Each test draws 15 random questions from our bank.
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Info row */}
                        <div className="grid grid-cols-4 gap-2">
                            {[
                                { icon: 'quiz', label: '15 Qs', val: 'Randomized' },
                                { icon: 'timer', label: '60s', val: 'Per Question' },
                                { icon: 'category', label: '5', val: 'Domains' },
                                { icon: 'insights', label: 'IQ', val: 'Score' },
                            ].map((item) => (
                                <div key={item.label} className="text-center p-3 rounded-xl"
                                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                                >
                                    <span className="material-icons text-violet-400 text-xl mb-1 block">{item.icon}</span>
                                    <span className="text-white font-bold text-sm block">{item.label}</span>
                                    <span className="text-white/30 text-[9px] uppercase tracking-wider">{item.val}</span>
                                </div>
                            ))}
                        </div>

                        {/* Domains */}
                        <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <h3 className="text-white/80 text-sm font-bold mb-3 flex items-center gap-2">
                                <span className="material-icons text-violet-400 text-base">category</span>
                                Cognitive Domains
                            </h3>
                            <div className="space-y-2">
                                {domains.map((d) => (
                                    <div key={d.name} className="flex items-center gap-3 py-1.5">
                                        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                            style={{ background: `${d.color}22`, border: `1px solid ${d.color}33` }}
                                        >
                                            <span className="material-icons text-sm" style={{ color: d.color }}>{d.icon}</span>
                                        </div>
                                        <div>
                                            <span className="text-white/80 text-sm font-medium">{d.name}</span>
                                            <span className="text-white/25 text-xs ml-2">{d.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="rounded-2xl p-4" style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.12)' }}>
                            <div className="flex items-start gap-3">
                                <span className="material-icons text-amber-400/60 mt-0.5">info</span>
                                <div className="text-sm text-amber-200/50 space-y-1.5">
                                    <p><strong className="text-amber-200/70">Important:</strong> This is a <strong className="text-amber-200/70">beta</strong> screening tool inspired by NIMHANS research frameworks. It is <strong className="text-amber-200/70">not</strong> an official NIMHANS product.</p>
                                    <p>Results are for self-awareness only. Consult a certified psychologist for clinical cognitive assessment.</p>
                                </div>
                            </div>
                        </div>

                        {/* Agree */}
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                                className="mt-1 w-5 h-5 rounded border-white/20 bg-white/5 text-violet-500 focus:ring-violet-500/50"
                            />
                            <span className="text-sm text-white/40 group-hover:text-white/60 transition-colors">
                                I understand this is a beta assessment for self-awareness purposes only, and I agree to proceed.
                            </span>
                        </label>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button onClick={() => navigate('/')}
                                className="px-6 py-3 rounded-full text-sm font-semibold text-white/50 transition-all hover:text-white/80"
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                            >
                                ← Back to Home
                            </button>
                            <button onClick={handleProceed} disabled={!agreed}
                                className={`flex-1 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${agreed
                                        ? 'text-white hover:scale-[1.02]'
                                        : 'text-white/20 cursor-not-allowed'
                                    }`}
                                style={agreed ? {
                                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                                    boxShadow: '0 8px 30px rgba(139,92,246,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                                } : {
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                }}
                            >
                                <span className="material-icons text-base">play_arrow</span>
                                Begin IQ Assessment
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
