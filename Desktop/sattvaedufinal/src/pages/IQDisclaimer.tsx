import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TOTAL_QUESTION_BANK } from '../lib/iqQuestions';

// ----------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------
interface Domain {
    icon: string;
    name: string;
    description: string;
    color: string;
}

interface InfoTile {
    icon: string;
    label: string;
    value: string;
}

// ----------------------------------------------------------------------
// Constants
// ----------------------------------------------------------------------
const COGNITIVE_DOMAINS: Domain[] = [
    { icon: 'grid_view', name: 'Pattern Recognition', description: 'Sequences & series', color: '#8b5cf6' },
    { icon: 'psychology', name: 'Logical Reasoning', description: 'Deduction & analysis', color: '#3b82f6' },
    { icon: 'calculate', name: 'Numerical Ability', description: 'Math & computation', color: '#10b981' },
    { icon: 'view_in_ar', name: 'Spatial Reasoning', description: 'Shapes & dimensions', color: '#f59e0b' },
    { icon: 'menu_book', name: 'Verbal Intelligence', description: 'Words & meaning', color: '#ec4899' },
];

const INFO_TILES: InfoTile[] = [
    { icon: 'quiz', label: '15 Qs', value: 'Randomized' },
    { icon: 'timer', label: '60s', value: 'Per Question' },
    { icon: 'category', label: '5', value: 'Domains' },
    { icon: 'insights', label: 'IQ', value: 'Score' },
];

// Liquid glass shared styles
const liquidGlass = {
    background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.05) 100%)',
    backdropFilter: 'blur(60px) saturate(1.6)',
    WebkitBackdropFilter: 'blur(60px) saturate(1.6)',
    border: '1px solid rgba(255,255,255,0.12)',
    boxShadow: '0 32px 64px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 0.5px rgba(255,255,255,0.06) inset',
};

const liquidGlassInner = {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
};

// ----------------------------------------------------------------------
// Helper Components
// ----------------------------------------------------------------------
const AnimatedBackground = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
            className="absolute w-[600px] h-[600px] rounded-full"
            style={{
                background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
                top: '-20%', right: '-10%',
            }}
            animate={{ scale: [1, 1.15, 1], x: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
            className="absolute w-[400px] h-[400px] rounded-full"
            style={{
                background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
                bottom: '-10%', left: '-5%',
            }}
            animate={{ scale: [1, 1.2, 1], y: [0, -15, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
            className="absolute w-[300px] h-[300px] rounded-full"
            style={{
                background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)',
                top: '60%', left: '40%',
            }}
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
            }}
        />
    </div>
);

const InfoTileItem = ({ icon, label, value }: InfoTile) => (
    <motion.div
        className="text-center p-3 rounded-xl"
        style={liquidGlassInner}
        whileHover={{ scale: 1.03, boxShadow: '0 8px 24px rgba(139,92,246,0.15), inset 0 1px 0 rgba(255,255,255,0.1)' }}
        transition={{ type: 'spring', stiffness: 300 }}
    >
        <span className="material-icons text-violet-400 text-xl mb-1 block">{icon}</span>
        <span className="text-white font-bold text-sm block">{label}</span>
        <span className="text-white/30 text-[9px] uppercase tracking-wider">{value}</span>
    </motion.div>
);

const DomainItem = ({ icon, name, description, color }: Domain) => (
    <motion.div
        className="flex items-center gap-3 py-2 px-2.5 rounded-xl transition-colors"
        whileHover={{
            x: 4,
            backgroundColor: 'rgba(255,255,255,0.04)',
            boxShadow: `0 0 20px ${color}15`,
        }}
        transition={{ type: 'spring', stiffness: 300 }}
    >
        <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
                background: `linear-gradient(135deg, ${color}20 0%, ${color}08 100%)`,
                border: `1px solid ${color}30`,
                boxShadow: `0 0 12px ${color}10`,
            }}
        >
            <span className="material-icons text-sm" style={{ color }}>{icon}</span>
        </div>
        <div className="flex-1 min-w-0">
            <span className="text-white/80 text-sm font-medium block truncate">{name}</span>
            <span className="text-white/25 text-xs">{description}</span>
        </div>
    </motion.div>
);

// ----------------------------------------------------------------------
// Main Component
// ----------------------------------------------------------------------
export default function IQDisclaimer() {
    const navigate = useNavigate();
    const [agreed, setAgreed] = useState(false);

    const handleProceed = () => {
        if (agreed) {
            sessionStorage.setItem('iqDisclaimerAccepted', 'true');
            navigate('/iq-test');
        }
    };

    return (
        <main
            className="min-h-screen relative overflow-hidden flex items-center justify-center p-4"
            style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1035 30%, #0d1b2a 60%, #162447 100%)' }}
        >
            <AnimatedBackground />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 max-w-2xl w-full"
            >
                <div className="rounded-[28px] overflow-hidden" style={liquidGlass}>
                    {/* Header — Liquid gradient */}
                    <header
                        className="relative p-6 sm:p-8 overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(59,130,246,0.1) 50%, rgba(236,72,153,0.08) 100%)',
                            borderBottom: '1px solid rgba(255,255,255,0.06)',
                        }}
                    >
                        {/* Subtle glass sheen */}
                        <div className="absolute inset-0 opacity-30"
                            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 50%)' }}
                        />
                        <div className="relative">
                            <div className="flex items-center gap-4 mb-4">
                                <motion.div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(139,92,246,0.25) 0%, rgba(99,102,241,0.15) 100%)',
                                        border: '1px solid rgba(139,92,246,0.25)',
                                        boxShadow: '0 0 30px rgba(139,92,246,0.15), inset 0 1px 0 rgba(255,255,255,0.1)',
                                    }}
                                    animate={{ boxShadow: ['0 0 20px rgba(139,92,246,0.1)', '0 0 35px rgba(139,92,246,0.2)', '0 0 20px rgba(139,92,246,0.1)'] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <span className="material-icons text-3xl text-violet-300">psychology</span>
                                </motion.div>
                                <div>
                                    <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">IQ Assessment</h1>
                                    <span
                                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(251,191,36,0.12) 0%, rgba(251,191,36,0.06) 100%)',
                                            border: '1px solid rgba(251,191,36,0.25)',
                                            color: '#fcd34d',
                                            boxShadow: '0 0 12px rgba(251,191,36,0.08)',
                                        }}
                                    >
                                        <span className="material-icons text-[10px]">science</span>
                                        Beta · {TOTAL_QUESTION_BANK}+ Question Bank
                                    </span>
                                </div>
                            </div>
                            <p className="text-white/35 text-sm leading-relaxed">
                                A cognitive assessment inspired by NIMHANS research methodologies. Available in English, Hindi & Kannada. Each test draws 15 random questions from our bank.
                            </p>
                        </div>
                    </header>

                    {/* Content */}
                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Info tiles */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {INFO_TILES.map((tile) => (
                                <InfoTileItem key={tile.label} {...tile} />
                            ))}
                        </div>

                        {/* Domains — Liquid glass panel */}
                        <div className="rounded-2xl p-4" style={liquidGlassInner}>
                            <h3 className="text-white/70 text-sm font-bold mb-3 flex items-center gap-2">
                                <span className="material-icons text-violet-400 text-base">category</span>
                                Cognitive Domains
                            </h3>
                            <div className="space-y-1">
                                {COGNITIVE_DOMAINS.map((domain) => (
                                    <DomainItem key={domain.name} {...domain} />
                                ))}
                            </div>
                        </div>

                        {/* Multilingual badge */}
                        <div className="rounded-2xl p-4 flex items-center gap-3" style={liquidGlassInner}>
                            <span className="material-icons text-violet-400/70">translate</span>
                            <div>
                                <span className="text-white/70 text-sm font-semibold block">Multilingual Support</span>
                                <span className="text-white/30 text-xs">Switch between 🇬🇧 English, 🇮🇳 हिंदी, and 🇮🇳 ಕನ್ನಡ on every question</span>
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div
                            className="rounded-2xl p-4"
                            style={{
                                background: 'linear-gradient(135deg, rgba(251,191,36,0.06) 0%, rgba(251,191,36,0.02) 100%)',
                                border: '1px solid rgba(251,191,36,0.12)',
                                backdropFilter: 'blur(20px)',
                            }}
                        >
                            <div className="flex items-start gap-3">
                                <span className="material-icons text-amber-400/60 mt-0.5">info</span>
                                <div className="text-sm text-amber-200/45 space-y-1.5">
                                    <p><strong className="text-amber-200/65">Important:</strong> This is a <strong className="text-amber-200/65">beta</strong> screening tool inspired by NIMHANS research frameworks. It is <strong className="text-amber-200/65">not</strong> an official NIMHANS product.</p>
                                    <p>Results are for self-awareness only. Consult a certified psychologist for clinical cognitive assessment.</p>
                                </div>
                            </div>
                        </div>

                        {/* Agreement checkbox */}
                        <div className="flex items-start gap-3">
                            <div className="relative flex items-center mt-1">
                                <input
                                    type="checkbox"
                                    id="agree-checkbox"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    className="sr-only peer"
                                />
                                <div
                                    className="w-5 h-5 rounded border border-white/20 bg-white/5 peer-focus:ring-2 peer-focus:ring-violet-500/50 peer-checked:bg-violet-500 peer-checked:border-violet-500 transition-all duration-200 flex items-center justify-center cursor-pointer"
                                    onClick={() => setAgreed(!agreed)}
                                >
                                    {agreed && <span className="material-icons text-white text-sm">check</span>}
                                </div>
                            </div>
                            <label
                                htmlFor="agree-checkbox"
                                className="text-sm text-white/35 hover:text-white/55 transition-colors cursor-pointer select-none"
                            >
                                I understand this is a beta assessment for self-awareness purposes only, and I agree to proceed.
                            </label>
                        </div>

                        {/* Action buttons */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={() => navigate('/')}
                                className="px-6 py-3 rounded-full text-sm font-semibold text-white/45 transition-all hover:text-white/75 hover:scale-[1.01]"
                                style={liquidGlassInner}
                            >
                                ← Back to Home
                            </button>
                            <motion.button
                                onClick={handleProceed}
                                disabled={!agreed}
                                className={`flex-1 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${agreed ? 'text-white' : 'text-white/20 cursor-not-allowed'
                                    }`}
                                style={agreed ? {
                                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                                    boxShadow: '0 8px 30px rgba(139,92,246,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                                } : {
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                }}
                                whileHover={agreed ? { scale: 1.02 } : undefined}
                                whileTap={agreed ? { scale: 0.98 } : undefined}
                            >
                                <span className="material-icons text-base">play_arrow</span>
                                Begin IQ Assessment
                            </motion.button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}
