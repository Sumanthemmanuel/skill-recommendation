import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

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
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900 flex items-center justify-center p-4">
            {/* Background decorations */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/30 dark:bg-indigo-900/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100/20 dark:bg-blue-900/10 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 max-w-2xl w-full"
            >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-700/50 overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 p-6 sm:p-8 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                    <span className="material-icons text-3xl">psychology</span>
                                </div>
                                <div>
                                    <h1 className="text-2xl sm:text-3xl font-bold font-display">IQ Assessment</h1>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-yellow-400/20 rounded-full text-yellow-200 text-xs font-bold uppercase tracking-wider">
                                        <span className="material-icons text-xs">science</span>
                                        Beta Version
                                    </span>
                                </div>
                            </div>
                            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
                                A cognitive assessment inspired by NIMHANS (National Institute of Mental Health and Neurosciences, India) research methodologies.
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Info cards */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                                { icon: 'quiz', label: '15 Questions', color: 'indigo' },
                                { icon: 'timer', label: '60s Each', color: 'purple' },
                                { icon: 'category', label: '5 Domains', color: 'blue' },
                                { icon: 'insights', label: 'IQ Score', color: 'violet' },
                            ].map((item) => (
                                <div key={item.label} className={`text-center p-3 rounded-xl bg-${item.color}-50 dark:bg-${item.color}-900/20 border border-${item.color}-100 dark:border-${item.color}-800/30`}>
                                    <span className={`material-icons text-${item.color}-500 text-xl mb-1 block`}>{item.icon}</span>
                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{item.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Domains */}
                        <div className="bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-4">
                            <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-3 text-sm flex items-center gap-2">
                                <span className="material-icons text-indigo-500 text-base">category</span>
                                Cognitive Domains Assessed
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {[
                                    { icon: 'grid_view', name: 'Pattern Recognition' },
                                    { icon: 'psychology', name: 'Logical Reasoning' },
                                    { icon: 'calculate', name: 'Numerical Ability' },
                                    { icon: 'view_in_ar', name: 'Spatial Reasoning' },
                                    { icon: 'menu_book', name: 'Verbal Intelligence' },
                                ].map((d) => (
                                    <div key={d.name} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                                        <span className="material-icons text-indigo-400 text-base">{d.icon}</span>
                                        {d.name}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-2xl p-4">
                            <div className="flex items-start gap-3">
                                <span className="material-icons text-amber-500 mt-0.5">info</span>
                                <div className="text-sm text-amber-800 dark:text-amber-200 space-y-2">
                                    <p><strong>Important Disclaimer:</strong></p>
                                    <p>This is a <strong>beta</strong> cognitive screening tool inspired by NIMHANS research frameworks. It is <strong>not</strong> an official NIMHANS product and should not be used as a clinical diagnostic tool.</p>
                                    <p>Results are indicative only and meant for self-awareness. For accurate cognitive assessment, please consult a certified psychologist.</p>
                                </div>
                            </div>
                        </div>

                        {/* Agreement */}
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                                className="mt-1 w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                                I understand this is a beta assessment for self-awareness purposes only, and I agree to proceed with the cognitive screening.
                            </span>
                        </label>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={() => navigate('/')}
                                className="px-6 py-3 rounded-full border-2 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-semibold transition-all text-sm"
                            >
                                ← Back to Home
                            </button>
                            <button
                                onClick={handleProceed}
                                disabled={!agreed}
                                className={`flex-1 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${agreed
                                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-200/50 dark:shadow-none hover:shadow-xl transform hover:-translate-y-0.5'
                                        : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                    }`}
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
