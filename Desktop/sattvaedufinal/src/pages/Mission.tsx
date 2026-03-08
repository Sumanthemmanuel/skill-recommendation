import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';

export default function Mission() {
    const { t } = useTranslation();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
    const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

    const missionPoints = [
        {
            icon: 'accessibility_new',
            titleKey: 'mission.breakStigma',
            descriptionKey: 'mission.breakStigmaDesc',
            gradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
            glow: 'rgba(244,63,94,0.25)',
            large: true,
        },
        {
            icon: 'psychology',
            titleKey: 'mission.earlyIntervention',
            descriptionKey: 'mission.earlyInterventionDesc',
            gradient: 'from-violet-500 via-purple-500 to-indigo-500',
            glow: 'rgba(124,58,237,0.25)',
            large: false,
        },
        {
            icon: 'school',
            titleKey: 'mission.empower',
            descriptionKey: 'mission.empowerDesc',
            gradient: 'from-cyan-500 via-sky-500 to-blue-500',
            glow: 'rgba(6,182,212,0.25)',
            large: false,
        },
        {
            icon: 'groups',
            titleKey: 'mission.community',
            descriptionKey: 'mission.communityDesc',
            gradient: 'from-emerald-500 via-teal-500 to-green-500',
            glow: 'rgba(16,185,129,0.25)',
            large: false,
        },
    ];

    const stats = [
        { numberKey: 'mission.stat1', labelKey: 'mission.stat1Label', gradient: 'from-orange-400 via-amber-500 to-yellow-500', icon: 'people' },
        { numberKey: 'mission.stat2', labelKey: 'mission.stat2Label', gradient: 'from-rose-400 via-pink-500 to-fuchsia-500', icon: 'healing' },
        { numberKey: 'mission.stat3', labelKey: 'mission.stat3Label', gradient: 'from-violet-400 via-purple-500 to-indigo-500', icon: 'psychology' },
        { numberKey: 'mission.stat4', labelKey: 'mission.stat4Label', gradient: 'from-cyan-400 via-teal-500 to-emerald-500', icon: 'school' },
    ];

    return (
        <div className="min-h-screen relative overflow-x-hidden">
            {/* ═══ Full Page Video Background ═══ */}
            <video
                autoPlay loop muted playsInline
                poster="/mission-bg.png"
                className="fixed inset-0 w-full h-full object-cover -z-20"
            >
                <source src="/mission-video.mp4" type="video/mp4" />
            </video>
            <div className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-30" style={{ backgroundImage: "url('/mission-bg.png')" }} />

            {/* Frosted overlays for contrast */}
            <div className="fixed inset-0 bg-gradient-to-b from-white/30 via-white/10 to-white/40 dark:from-gray-900/50 dark:via-gray-900/20 dark:to-gray-900/60 -z-10" />
            <div className="fixed bottom-0 left-0 w-72 h-36 bg-gradient-to-tr from-white/60 dark:from-gray-900/60 via-white/20 dark:via-gray-900/20 to-transparent z-0 pointer-events-none" />
            <div className="fixed bottom-0 right-0 w-72 h-36 bg-gradient-to-tl from-white/60 dark:from-gray-900/60 via-white/20 dark:via-gray-900/20 to-transparent z-0 pointer-events-none" />

            {/* ═══════════════════════════════════════
                 SECTION 1 — CINEMATIC HERO
                 ═══════════════════════════════════════ */}
            <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
                {/* Animated aurora orbs */}
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-violet-400/20 to-fuchsia-400/10 blur-[100px] animate-blob" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-teal-400/15 to-cyan-400/10 blur-[100px] animate-blob animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/10 to-lavender/10 blur-[120px] animate-blob animation-delay-4000" />

                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="relative z-10 max-w-5xl mx-auto text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="inline-flex items-center gap-2.5 px-6 py-2.5 liquid-glass liquid-glass-shine text-primary text-sm font-bold uppercase tracking-[0.2em] rounded-full mb-8 shadow-xl animate-breathing-slow">
                            <span className="material-icons text-base">flag</span>
                            {t('mission.badge')}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.05] tracking-tight"
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 dark:from-white dark:via-gray-100 dark:to-gray-400">
                            {t('mission.title')}
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12"
                    >
                        {t('mission.subtitle')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="flex gap-4 justify-center flex-wrap"
                    >
                        <Link
                            to="/assessment"
                            className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-teal-600 text-white font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 relative overflow-hidden"
                        >
                            <span className="relative z-10">{t('mission.ctaStart')}</span>
                            <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
                >
                    <span className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 font-medium">Scroll</span>
                    <span className="material-icons text-2xl text-gray-400 dark:text-gray-500 animate-bounce">expand_more</span>
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════
                 SECTION 2 — IMPACT STATS
                 ═══════════════════════════════════════ */}
            <section className="relative py-32 px-6 overflow-hidden">
                {/* Background mesh */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 dark:via-gray-900/30 to-transparent" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="text-center mb-20"
                    >
                        <span className="inline-block py-1.5 px-5 rounded-full liquid-glass text-purple-600 dark:text-purple-300 text-sm font-bold tracking-wider uppercase mb-5">
                            Research & Reality
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
                            {t('mission.problemTitle')}
                        </h2>
                        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            {t('mission.problemSubtitle')}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.labelKey}
                                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="group relative"
                            >
                                {/* Glow backdrop */}
                                <div className={`absolute -inset-1 bg-gradient-to-br ${stat.gradient} rounded-3xl opacity-0 group-hover:opacity-20 transition-all duration-700 blur-2xl`} />

                                <div className="relative h-full p-8 lg:p-10 liquid-glass liquid-glass-shine rounded-3xl border border-white/20 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 group-hover:border-white/40 dark:group-hover:border-white/20">
                                    {/* Icon */}
                                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                                        <span className="material-icons text-white text-xl">{stat.icon}</span>
                                    </div>

                                    {/* Number */}
                                    <div className={`text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br ${stat.gradient} mb-4 font-display leading-none`}>
                                        {t(stat.numberKey)}
                                    </div>

                                    {/* Divider */}
                                    <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${stat.gradient} mb-5 opacity-40 group-hover:opacity-80 group-hover:w-24 transition-all duration-500`} />

                                    {/* Label */}
                                    <p className="text-gray-700 dark:text-gray-300 font-semibold text-lg leading-snug">
                                        {t(stat.labelKey)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
                 SECTION 3 — MISSION PILLARS (BENTO)
                 ═══════════════════════════════════════ */}
            <section className="relative py-32 px-6 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-violet-200/15 via-primary/10 to-teal-200/15 dark:from-violet-900/10 dark:via-primary/5 dark:to-teal-900/10 blur-[100px]" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="text-center mb-20"
                    >
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-gray-900 dark:text-white font-bold mb-4">
                            {t('mission.howTitle')}
                        </h2>
                        <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500 rounded-full mx-auto" />
                    </motion.div>

                    {/* Bento Grid — 1 large + 3 smaller */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
                        {missionPoints.map((point, index) => (
                            <motion.div
                                key={point.titleKey}
                                initial={{ opacity: 0, y: 40, rotateX: 5 }}
                                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                className={`group relative ${index === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}
                            >
                                {/* Glow backdrop */}
                                <div
                                    className="absolute -inset-1 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"
                                    style={{ background: `radial-gradient(circle, ${point.glow}, transparent 70%)` }}
                                />

                                <div className={`relative h-full p-8 lg:p-10 liquid-glass liquid-glass-shine rounded-[2rem] border border-white/15 dark:border-white/8 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 group-hover:border-white/35 dark:group-hover:border-white/15 flex flex-col`}>
                                    {/* Icon with glow */}
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${point.gradient} flex items-center justify-center text-white shadow-xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                                        <span className="material-icons text-3xl">{point.icon}</span>
                                    </div>

                                    {/* Connector dot */}
                                    <div className={`absolute top-8 right-8 w-3 h-3 rounded-full bg-gradient-to-br ${point.gradient} opacity-40 group-hover:opacity-100 group-hover:shadow-lg transition-all duration-500`} />

                                    <h3 className="font-display text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                        {t(point.titleKey)}
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed flex-1">
                                        {t(point.descriptionKey)}
                                    </p>

                                    {/* Bottom accent bar */}
                                    <div className={`mt-6 h-1 w-0 group-hover:w-full rounded-full bg-gradient-to-r ${point.gradient} transition-all duration-700 opacity-50`} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
                 SECTION 4 — CINEMATIC QUOTE SPOTLIGHT
                 ═══════════════════════════════════════ */}
            <section className="relative py-32 px-6 overflow-hidden">
                {/* Deep gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-100/60 via-primary/25 to-cyan-100/60 dark:from-violet-950/40 dark:via-primary/15 dark:to-cyan-950/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent dark:from-gray-900/20" />

                {/* Ambient glow orbs */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-rose-300/20 dark:bg-rose-700/10 rounded-full blur-[120px] animate-breathing-slow" />
                <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-amber-300/20 dark:bg-amber-700/10 rounded-full blur-[120px] animate-breathing-slow animation-delay-2000" />

                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-5xl mx-auto relative z-10"
                >
                    <div className="relative p-12 md:p-16 lg:p-20 liquid-glass liquid-glass-shine rounded-[2.5rem] shadow-2xl border border-white/25 dark:border-white/10">
                        {/* Large decorative quote marks */}
                        <div className="absolute top-6 left-8 md:top-8 md:left-12">
                            <span className="text-8xl md:text-9xl font-display leading-none bg-clip-text text-transparent bg-gradient-to-br from-primary/30 to-violet-500/20 select-none">
                                "
                            </span>
                        </div>

                        <div className="relative z-10 text-center pt-8 md:pt-4">
                            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800 dark:text-white italic leading-snug mb-10 tracking-tight">
                                {t('mission.quoteText')}
                            </blockquote>

                            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6" />

                            <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium">
                                — {t('mission.quoteAuthor')}
                            </p>
                        </div>

                        {/* Closing quote */}
                        <div className="absolute bottom-6 right-8 md:bottom-8 md:right-12">
                            <span className="text-8xl md:text-9xl font-display leading-none bg-clip-text text-transparent bg-gradient-to-br from-violet-500/20 to-primary/30 select-none rotate-180 inline-block">
                                "
                            </span>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════
                 SECTION 5 — CALL TO ACTION
                 ═══════════════════════════════════════ */}
            <section className="relative py-32 px-6 overflow-hidden">
                {/* Mesh gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-surface-dark dark:to-gray-900" />

                {/* Decorative gradient circles */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-violet-500/10 to-transparent rounded-full blur-[80px]" />

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-5xl mx-auto relative z-10"
                >
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Left — Text */}
                        <div className="flex-1 text-center lg:text-left">
                            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-gray-900 dark:text-white font-bold mb-6 leading-tight">
                                {t('mission.ctaTitle')}
                            </h2>
                            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
                                {t('mission.ctaDescription')}
                            </p>
                        </div>

                        {/* Right — Buttons */}
                        <div className="flex flex-col gap-5 w-full sm:w-auto">
                            <Link
                                to="/assessment"
                                className="group relative px-10 py-4 rounded-2xl bg-gradient-to-r from-primary to-teal-600 text-white font-bold text-lg text-center transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    <span className="material-icons">rocket_launch</span>
                                    {t('mission.ctaStart')}
                                </span>
                                <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </Link>
                            <Link
                                to="/about"
                                className="group px-10 py-4 rounded-2xl liquid-glass liquid-glass-shine border border-white/20 dark:border-white/10 text-gray-800 dark:text-white font-bold text-lg text-center transition-all duration-500 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30"
                            >
                                <span className="flex items-center justify-center gap-3">
                                    <span className="material-icons text-primary">auto_stories</span>
                                    {t('mission.ctaLearn')}
                                </span>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Bottom spacer for footer breathing room */}
            <div className="h-1" />
        </div>
    );
}
