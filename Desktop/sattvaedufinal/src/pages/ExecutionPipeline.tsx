/**
 * Execution Pipeline
 * 
 * Public page showing the execution phases of the Sattva Club initiative.
 * Animated phase timeline with descriptions and progress indicators.
 */

import { motion } from 'framer-motion';

const glassCard: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '1.25rem',
};

interface Phase {
    number: number;
    title: string;
    description: string;
    status: 'completed' | 'active' | 'upcoming';
    icon: string;
    color: string;
    tasks: string[];
    timeline: string;
}

const PHASES: Phase[] = [
    {
        number: 1,
        title: 'Foundation & Research',
        description: 'Establishing the theoretical framework and validating our approach with NIMHANS-backed research.',
        status: 'completed',
        icon: '🔬',
        color: 'from-emerald-500 to-green-600',
        tasks: [
            'Literature review on student mental health',
            'NIMHANS collaboration framework',
            'Assessment tool development',
            'Team formation and role assignment',
        ],
        timeline: 'Q1 2025',
    },
    {
        number: 2,
        title: 'Platform Development',
        description: 'Building the digital infrastructure — website, assessment tools, and admin systems.',
        status: 'completed',
        icon: '💻',
        color: 'from-blue-500 to-indigo-600',
        tasks: [
            'Website design and development',
            'Mental health assessment tool',
            'IQ assessment system',
            'Admin dashboard and RBAC system',
        ],
        timeline: 'Q2 2025',
    },
    {
        number: 3,
        title: 'Pilot Launch',
        description: 'Rolling out pilot programs in select colleges to validate the model and gather feedback.',
        status: 'active',
        icon: '🚀',
        color: 'from-violet-500 to-purple-600',
        tasks: [
            'Onboard first 5 college hubs',
            'Train Club Leads and Facilitators',
            'Conduct pilot wellness sessions',
            'Collect data and iterate',
        ],
        timeline: 'Q3 2025',
    },
    {
        number: 4,
        title: 'Scale & Impact',
        description: 'Expanding to more institutions and measuring long-term mental health impact on students.',
        status: 'upcoming',
        icon: '📈',
        color: 'from-amber-500 to-orange-600',
        tasks: [
            'Scale to 50+ college hubs',
            'Launch faculty mentor program',
            'Publish impact research',
            'National conference participation',
        ],
        timeline: 'Q4 2025',
    },
    {
        number: 5,
        title: 'Sustainability & AI',
        description: 'Integrating AI-powered recommendations and building long-term sustainability models.',
        status: 'upcoming',
        icon: '🤖',
        color: 'from-cyan-500 to-teal-600',
        tasks: [
            'AI mental health recommendation engine',
            'SAT/ACT-style employability assessment',
            'Revenue sustainability model',
            'Pan-India expansion strategy',
        ],
        timeline: '2026',
    },
];

const statusConfig = {
    completed: { label: 'Completed', bg: 'bg-emerald-500/20', text: 'text-emerald-400', dot: 'bg-emerald-500' },
    active: { label: 'In Progress', bg: 'bg-violet-500/20', text: 'text-violet-400', dot: 'bg-violet-500 animate-pulse' },
    upcoming: { label: 'Upcoming', bg: 'bg-white/5', text: 'text-white/40', dot: 'bg-white/20' },
};

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};
const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function ExecutionPipeline() {
    const completedCount = PHASES.filter(p => p.status === 'completed').length;
    const progress = (completedCount / PHASES.length) * 100;

    return (
        <div className="min-h-screen text-white py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                            Execution Pipeline
                        </span>
                    </h1>
                    <p className="text-lg text-white/50 max-w-2xl mx-auto mb-8">
                        Our strategic roadmap from research to national impact — each phase carefully designed to build upon the last.
                    </p>

                    {/* Overall Progress */}
                    <div className="max-w-md mx-auto">
                        <div className="flex justify-between text-xs text-white/40 mb-2">
                            <span>Overall Progress</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-blue-500 to-violet-500"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Timeline */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="relative"
                >
                    {/* Vertical line */}
                    <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px"
                        style={{ background: 'linear-gradient(to bottom, rgba(139,92,246,0.3), rgba(6,182,212,0.1), transparent)' }}
                    />

                    <div className="space-y-6">
                        {PHASES.map((phase) => {
                            const cfg = statusConfig[phase.status];
                            return (
                                <motion.div
                                    key={phase.number}
                                    variants={itemVariants}
                                    className="relative pl-16 sm:pl-20"
                                >
                                    {/* Timeline dot */}
                                    <div className={`absolute left-[18px] sm:left-[26px] top-6 w-4 h-4 rounded-full ${cfg.dot} ring-4 ring-[#0d0d1a]`} />

                                    <motion.div
                                        whileHover={{ scale: 1.01, x: 4 }}
                                        className={`p-6 relative overflow-hidden ${phase.status === 'active' ? 'ring-1 ring-violet-500/30' : ''}`}
                                        style={glassCard}
                                    >
                                        {/* Accent bar */}
                                        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${phase.color} rounded-l-xl`} />

                                        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                                            <div className="flex-1">
                                                {/* Header */}
                                                <div className="flex items-center gap-3 mb-2">
                                                    <span className="text-2xl">{phase.icon}</span>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="text-lg font-bold text-white">Phase {phase.number}: {phase.title}</h3>
                                                        </div>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${cfg.bg} ${cfg.text}`}>
                                                                {cfg.label}
                                                            </span>
                                                            <span className="text-xs text-white/30">{phase.timeline}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <p className="text-sm text-white/50 mb-4 ml-11">{phase.description}</p>

                                                {/* Tasks */}
                                                <div className="ml-11 space-y-1.5">
                                                    {phase.tasks.map((task, i) => (
                                                        <div key={i} className="flex items-center gap-2">
                                                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                                                phase.status === 'completed' ? 'bg-emerald-500' :
                                                                phase.status === 'active' ? 'bg-violet-500' :
                                                                'bg-white/15'
                                                            }`} />
                                                            <span className={`text-sm ${
                                                                phase.status === 'completed' ? 'text-white/50 line-through' :
                                                                phase.status === 'active' ? 'text-white/60' :
                                                                'text-white/30'
                                                            }`}>{task}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <p className="text-white/40 text-sm mb-4">Want to be part of this journey?</p>
                    <motion.a
                        href="/register-hub"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-block px-8 py-3 rounded-xl font-medium text-white"
                        style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}
                    >
                        Register Your Hub →
                    </motion.a>
                </motion.div>
            </div>
        </div>
    );
}
