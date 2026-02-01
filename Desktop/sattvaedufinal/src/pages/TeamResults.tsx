import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTeamAssessment } from '../context/TeamAssessmentContext';
import { SECTION_MAX_SCORES } from '../lib/teamAssessmentQuestions';

export default function TeamResults() {
    const navigate = useNavigate();
    const { state, logout } = useTeamAssessment();

    // Redirect if not completed
    useEffect(() => {
        if (!state.isComplete && !state.isTerminated) {
            navigate('/team-login');
        }
    }, [state.isComplete, state.isTerminated, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/team-login');
    };

    if (!state.scores || !state.roleAllocation) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
            </div>
        );
    }

    const totalScore = state.scores.A + state.scores.B + state.scores.C + state.scores.D;
    const maxScore = SECTION_MAX_SCORES.A + SECTION_MAX_SCORES.B + SECTION_MAX_SCORES.C + SECTION_MAX_SCORES.D;
    const percentage = Math.round((totalScore / maxScore) * 100);

    const sectionData = [
        { key: 'A' as const, name: 'Architect', icon: 'engineering', color: 'from-blue-500 to-cyan-500' },
        { key: 'B' as const, name: 'Brain (AI)', icon: 'psychology', color: 'from-purple-500 to-pink-500' },
        { key: 'C' as const, name: 'Builder', icon: 'design_services', color: 'from-orange-500 to-yellow-500' },
        { key: 'D' as const, name: 'Strategist', icon: 'leaderboard', color: 'from-green-500 to-emerald-500' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    {state.isTerminated ? (
                        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl">
                            <span className="material-icons text-3xl text-red-400 mb-2">warning</span>
                            <h2 className="text-xl font-bold text-red-400">Assessment Terminated</h2>
                            <p className="text-gray-400 text-sm">Your test was terminated due to tab violations.</p>
                        </div>
                    ) : (
                        <div className="mb-6">
                            <span className="material-icons text-5xl text-green-400 mb-2">check_circle</span>
                            <h2 className="text-2xl font-bold text-green-400">Assessment Complete!</h2>
                        </div>
                    )}

                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                        Team Competency Results
                    </h1>
                    <p className="text-gray-400">
                        {state.username}'s Performance Analysis
                    </p>
                </motion.div>

                {/* Overall Score */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8 mb-8 text-center"
                >
                    <div className="relative w-32 h-32 mx-auto mb-4">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth="12"
                                fill="none"
                            />
                            <circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke="url(#gradient)"
                                strokeWidth="12"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray={`${percentage * 3.52} 352`}
                            />
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#14b8a6" />
                                    <stop offset="100%" stopColor="#6366f1" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-3xl font-bold">{percentage}%</span>
                        </div>
                    </div>
                    <p className="text-xl font-semibold text-white">
                        {totalScore} / {maxScore} Points
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                        Tab Violations: {state.tabViolations} | Webcam: {state.webcamEnabled ? 'Enabled' : 'Disabled'}
                    </p>
                </motion.div>

                {/* Section Scores */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                >
                    {sectionData.map((section) => (
                        <div
                            key={section.key}
                            className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-4 text-center"
                        >
                            <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center`}>
                                <span className="material-icons text-white">{section.icon}</span>
                            </div>
                            <h3 className="text-sm font-medium text-gray-400 mb-1">{section.name}</h3>
                            <p className="text-2xl font-bold text-white">
                                {state.scores![section.key]} / {SECTION_MAX_SCORES[section.key]}
                            </p>
                        </div>
                    ))}
                </motion.div>

                {/* Role Allocation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-primary/20 to-teal-500/20 backdrop-blur-lg rounded-2xl border border-primary/30 p-8 mb-8"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center">
                            <span className="material-icons text-3xl text-white">badge</span>
                        </div>
                        <div>
                            <h2 className="text-sm font-medium text-primary/80 uppercase tracking-wider">Recommended Role</h2>
                            <h3 className="text-2xl font-bold text-white">{state.roleAllocation.role}</h3>
                        </div>
                    </div>

                    <p className="text-gray-300 mb-4">{state.roleAllocation.description}</p>

                    <div>
                        <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Responsibilities:</h4>
                        <div className="flex flex-wrap gap-2">
                            {state.roleAllocation.tasks.map((task, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300"
                                >
                                    {task}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Notes */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 mb-8"
                >
                    <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                        <span className="material-icons text-yellow-400">lightbulb</span>
                        T-Shaped Team Insight
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Ideally, you should have <strong className="text-white">1 primary strength</strong> (score 5-6 in one section)
                        and <strong className="text-white">1 secondary strength</strong> (score 3-4 in another).
                        This creates a "T-shaped" skill profile — deep expertise in one area with supporting knowledge in others.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <button
                        onClick={handleLogout}
                        className="px-6 py-3 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-all border border-white/10 flex items-center justify-center gap-2"
                    >
                        <span className="material-icons">logout</span>
                        Logout
                    </button>
                    <Link
                        to="/"
                        className="px-6 py-3 bg-gradient-to-r from-primary to-teal-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-icons">home</span>
                        Return to Home
                    </Link>
                </motion.div>

                {/* Footer */}
                <p className="text-center text-gray-600 text-xs mt-12">
                    Results have been saved securely. Admin will review your assessment.
                </p>
            </div>
        </div>
    );
}
