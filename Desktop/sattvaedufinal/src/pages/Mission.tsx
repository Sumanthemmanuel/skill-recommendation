import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Mission() {
    const { t } = useTranslation();

    const missionPoints = [
        {
            icon: 'accessibility_new',
            titleKey: 'mission.breakStigma',
            descriptionKey: 'mission.breakStigmaDesc'
        },
        {
            icon: 'psychology',
            titleKey: 'mission.earlyIntervention',
            descriptionKey: 'mission.earlyInterventionDesc'
        },
        {
            icon: 'school',
            titleKey: 'mission.empower',
            descriptionKey: 'mission.empowerDesc'
        },
        {
            icon: 'groups',
            titleKey: 'mission.community',
            descriptionKey: 'mission.communityDesc'
        }
    ];

    const stats = [
        { numberKey: 'mission.stat1', labelKey: 'mission.stat1Label' },
        { numberKey: 'mission.stat2', labelKey: 'mission.stat2Label' },
        { numberKey: 'mission.stat3', labelKey: 'mission.stat3Label' },
        { numberKey: 'mission.stat4', labelKey: 'mission.stat4Label' }
    ];

    return (
        <div className="min-h-screen pt-24 relative">
            {/* Full Page Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster="/mission-bg.png"
                className="fixed inset-0 w-full h-full object-cover -z-20"
            >
                <source src="/mission-video.mp4" type="video/mp4" />
            </video>
            {/* Fallback Background Image */}
            <div
                className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-30"
                style={{ backgroundImage: "url('/mission-bg.png')" }}
            />
            {/* Watermark Cover Overlays */}
            <div className="fixed bottom-0 left-0 w-72 h-36 bg-gradient-to-tr from-white/60 dark:from-gray-900/60 via-white/20 dark:via-gray-900/20 to-transparent z-0" />
            <div className="fixed bottom-0 right-0 w-72 h-36 bg-gradient-to-tl from-white/60 dark:from-gray-900/60 via-white/20 dark:via-gray-900/20 to-transparent z-0" />
            {/* Very light readability overlay */}
            <div className="fixed inset-0 bg-white/5 dark:bg-gray-900/10 z-0" />

            {/* Hero - Transparent to show video */}
            <section className="py-16 px-6 relative overflow-hidden">
                {/* Decorative blobs only - no solid backgrounds */}
                <div className="absolute top-0 right-1/4 w-64 h-64 bg-purple-200/10 dark:bg-purple-900/5 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-teal-200/10 dark:bg-teal-900/5 rounded-full blur-3xl animate-blob animation-delay-2000" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest rounded-full mb-6">
                            <span className="material-icons text-sm">flag</span>
                            {t('mission.badge')}
                        </span>
                        <h1 className="font-display text-4xl md:text-6xl text-gray-900 dark:text-white font-bold mb-6">
                            {t('mission.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                            {t('mission.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* The Problem / Research - Transparent */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Light decorative blobs only */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/10 dark:bg-purple-900/5 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200/10 dark:bg-pink-900/5 rounded-full blur-3xl animate-blob animation-delay-2000" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 text-sm font-semibold mb-4 border border-purple-200 dark:border-purple-800">
                            Research & Reality
                        </span>
                        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                            {t('mission.problemTitle')}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            {t('mission.problemSubtitle')}
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.labelKey}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative group"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${index === 0 ? 'from-orange-400 to-pink-500' :
                                    index === 1 ? 'from-purple-400 to-indigo-500' :
                                        index === 2 ? 'from-cyan-400 to-blue-500' :
                                            'from-emerald-400 to-teal-500'
                                    } rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300 blur-xl`} />

                                <div className="relative h-full p-8 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                    <div className={`text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br ${index === 0 ? 'from-orange-400 to-pink-600' :
                                        index === 1 ? 'from-purple-400 to-indigo-600' :
                                            index === 2 ? 'from-cyan-400 to-blue-600' :
                                                'from-emerald-400 to-teal-600'
                                        } mb-4 font-display`}>
                                        {t(stat.numberKey)}
                                    </div>
                                    <div className="h-1 w-12 rounded-full bg-gray-200 dark:bg-gray-700 mb-4" />
                                    <p className="text-gray-700 dark:text-gray-300 font-medium text-lg leading-snug">
                                        {t(stat.labelKey)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Points */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-display text-3xl md:text-4xl text-gray-900 dark:text-white font-bold mb-4">
                            {t('mission.howTitle')}
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {missionPoints.map((point, index) => (
                            <motion.div
                                key={point.titleKey}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex gap-6 p-6 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/40 dark:border-white/10"
                            >
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-primary flex items-center justify-center text-white flex-shrink-0 shadow-lg">
                                    <span className="material-icons text-2xl text-white">{point.icon}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-2">
                                        {t(point.titleKey)}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {t(point.descriptionKey)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote */}
            <section className="py-20 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-100/50 via-primary/20 to-cyan-100/50 dark:from-violet-950/30 dark:via-primary/10 dark:to-cyan-950/30" />

                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-48 h-48 bg-rose-200/40 dark:bg-rose-900/20 rounded-full blur-3xl" />
                <div className="absolute bottom-10 right-10 w-48 h-48 bg-amber-200/40 dark:bg-amber-900/20 rounded-full blur-3xl" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center relative z-10"
                >
                    <span className="material-icons text-6xl text-primary/30 mb-6">format_quote</span>
                    <blockquote className="font-display text-2xl md:text-3xl text-gray-800 dark:text-white italic mb-6">
                        {t('mission.quoteText')}
                    </blockquote>
                    <p className="text-gray-600 dark:text-gray-400">
                        — {t('mission.quoteAuthor')}
                    </p>
                </motion.div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 bg-white dark:bg-surface-dark">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="font-display text-3xl md:text-4xl text-gray-900 dark:text-white font-bold mb-6">
                        {t('mission.ctaTitle')}
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                        {t('mission.ctaDescription')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/assessment"
                            className="px-8 py-3 rounded-full bg-primary text-white hover:bg-teal-700 font-bold transition-all"
                        >
                            {t('mission.ctaStart')}
                        </Link>
                        <Link
                            to="/about"
                            className="px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold transition-all"
                        >
                            {t('mission.ctaLearn')}
                        </Link>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
