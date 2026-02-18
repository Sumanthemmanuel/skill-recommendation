import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

// Import team member images
import teamLeadImg from '../assets/team-lead.jpeg';
import outreachLeadImg from '../assets/outreach-lead.jpeg';
import researchLeadImg from '../assets/research-lead.jpeg';
import legalLeadImg from '../assets/leaga-lead.jpeg';
import culturalLeadImg from '../assets/cultural lead.jpeg';

interface TeamMember {
    image: string;
    nameKey: string;
    roleKey: string;
    bioKey: string;
    wordsKey: string;
}

export default function About() {
    const { t } = useTranslation();
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    const teamMembers: TeamMember[] = [
        {
            image: teamLeadImg,
            nameKey: 'about.teamMember1Name',
            roleKey: 'about.teamMember1Role',
            bioKey: 'about.teamMember1Bio',
            wordsKey: 'about.teamMember1Words'
        },
        {
            image: outreachLeadImg,
            nameKey: 'about.teamMember2Name',
            roleKey: 'about.teamMember2Role',
            bioKey: 'about.teamMember2Bio',
            wordsKey: 'about.teamMember2Words'
        },
        {
            image: researchLeadImg,
            nameKey: 'about.teamMember3Name',
            roleKey: 'about.teamMember3Role',
            bioKey: 'about.teamMember3Bio',
            wordsKey: 'about.teamMember3Words'
        },
        {
            image: legalLeadImg,
            nameKey: 'about.teamMember4Name',
            roleKey: 'about.teamMember4Role',
            bioKey: 'about.teamMember4Bio',
            wordsKey: 'about.teamMember4Words'
        },
        {
            image: culturalLeadImg,
            nameKey: 'about.teamMember5Name',
            roleKey: 'about.teamMember5Role',
            bioKey: 'about.teamMember5Bio',
            wordsKey: 'about.teamMember5Words'
        }
    ];


    return (
        <div className="min-h-screen pt-24 relative">
            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster="/about-bg-new.jpg"
                className="fixed inset-0 w-full h-full object-cover -z-20"
            >
                <source src="/about-video.mp4" type="video/mp4" />
            </video>
            {/* Fallback Background Image */}
            <div
                className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-30"
                style={{ backgroundImage: "url('/about-bg-new.jpg')" }}
            />
            {/* Watermark Cover - Bottom Corners */}
            <div className="fixed bottom-0 left-0 w-80 h-40 bg-gradient-to-tr from-white/70 dark:from-gray-900/70 via-white/30 dark:via-gray-900/30 to-transparent z-0" />
            <div className="fixed bottom-0 right-0 w-80 h-40 bg-gradient-to-tl from-white/70 dark:from-gray-900/70 via-white/30 dark:via-gray-900/30 to-transparent z-0" />
            {/* Very light overlay for text readability */}
            <div className="fixed inset-0 bg-white/10 dark:bg-gray-900/20 z-0" />

            {/* Hero */}
            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest rounded-full mb-6">
                            <span className="material-icons text-sm">info</span>
                            {t('about.badge')}
                        </span>
                        <h1 className="font-display text-4xl md:text-6xl text-gray-900 dark:text-white font-bold mb-6">
                            {t('about.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                            {t('about.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Story Section - Transparent to show video */}
            <section className="py-20 px-6 relative overflow-hidden">
                {/* Removed opaque backgrounds to let video show through */}
                {/* Decorative Blobs - now more transparent */}
                <div className="absolute top-10 right-10 w-64 h-64 bg-rose-200/20 dark:bg-rose-900/10 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-10 left-10 w-64 h-64 bg-violet-200/20 dark:bg-violet-900/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 gap-12 items-center"
                    >
                        <div>
                            <h2 className="font-display text-3xl md:text-4xl text-gray-900 dark:text-white font-bold mb-6">
                                {t('about.storyTitle')}
                            </h2>
                            <div className="space-y-4 text-gray-600 dark:text-gray-300">
                                <p>{t('about.storyP1')}</p>
                                <p>{t('about.storyP2')}</p>
                                <p>{t('about.storyP3')}</p>
                                <p>{t('about.storyP4')}</p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-20 blur-xl animate-pulse" />
                            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl relative">
                                <img
                                    src="/our-story.jpg"
                                    alt="Hands reaching out with light"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Values - Transparent to show video */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Decorative blobs - very transparent */}
                <div className="absolute top-20 left-0 w-72 h-72 bg-purple-200/15 dark:bg-purple-900/10 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-20 right-0 w-72 h-72 bg-teal-200/15 dark:bg-teal-900/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100/10 dark:bg-blue-900/5 rounded-full blur-3xl animate-blob animation-delay-4000" />

                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-display text-4xl md:text-5xl text-gray-900 dark:text-white font-bold mb-4">
                            {t('about.valuesTitle')}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            {t('about.valuesSubtitle')}
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: 'security',
                                titleKey: 'about.privacyTitle',
                                descriptionKey: 'about.privacyDescription',
                                gradient: 'from-violet-500 via-indigo-500 to-blue-600',
                                bg: 'bg-gradient-to-br from-violet-50/70 to-blue-50/70 dark:from-violet-900/30 dark:to-blue-900/30'
                            },
                            {
                                icon: 'diversity_3',
                                titleKey: 'about.inclusiveTitle',
                                descriptionKey: 'about.inclusiveDescription',
                                gradient: 'from-rose-500 via-pink-500 to-purple-600',
                                bg: 'bg-gradient-to-br from-rose-50/70 to-pink-50/70 dark:from-rose-900/30 dark:to-pink-900/30'
                            },
                            {
                                icon: 'science',
                                titleKey: 'about.evidenceTitle',
                                descriptionKey: 'about.evidenceDescription',
                                gradient: 'from-cyan-500 via-teal-500 to-emerald-600',
                                bg: 'bg-gradient-to-br from-cyan-50/70 to-emerald-50/70 dark:from-cyan-900/30 dark:to-emerald-900/30'
                            },
                            {
                                icon: 'favorite',
                                titleKey: 'about.compassionTitle',
                                descriptionKey: 'about.compassionDescription',
                                gradient: 'from-amber-500 via-orange-500 to-rose-600',
                                bg: 'bg-gradient-to-br from-amber-50/70 to-rose-50/70 dark:from-amber-900/30 dark:to-rose-900/30'
                            }
                        ].map((value, index) => (
                            <motion.div
                                key={value.titleKey}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`flex gap-6 p-8 rounded-3xl ${value.bg} backdrop-blur-xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/40 dark:border-white/10 hover:-translate-y-2 group`}
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-lg group-hover:rotate-6 transition-transform duration-300`}>
                                    <span className="material-icons text-3xl">{value.icon}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-2xl text-gray-800 dark:text-white mb-3">
                                        {t(value.titleKey)}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                        {t(value.descriptionKey)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team - Transparent to show video */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Removed solid backgrounds */}
                {/* Decorative elements - light */}
                <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-200/10 dark:bg-cyan-900/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-rose-200/10 dark:bg-rose-900/5 rounded-full blur-3xl" />
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-display text-4xl md:text-5xl text-gray-900 dark:text-white font-bold mb-4">
                            {t('about.teamTitle')}
                        </h2>
                        <p className="text-lg text-gray-500 dark:text-gray-400">
                            {t('about.teamSubtitle')}
                        </p>
                    </motion.div>

                    {/* Captain - Featured prominently */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex justify-center mb-12"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="group relative cursor-pointer"
                            onClick={() => setSelectedMember(teamMembers[0])}
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/20 via-primary/10 to-transparent rounded-3xl transform group-hover:translate-y-2 transition-transform duration-300 -z-10" />
                            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-primary to-purple-500 rounded-3xl opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-300 -z-10 animate-pulse" />
                            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-yellow-400/50 dark:border-yellow-400/30 hover:border-yellow-400 dark:hover:border-yellow-400">
                                {/* Crown Icon */}
                                <div className="absolute -top-4 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full p-2 shadow-lg">
                                    <span className="material-icons text-white text-xl">stars</span>
                                </div>
                                <div className="w-28 h-28 mt-2 mb-4 rounded-full overflow-hidden transform group-hover:scale-110 transition-transform duration-300 shadow-xl ring-4 ring-yellow-400/50 group-hover:ring-yellow-400">
                                    <img
                                        src={teamMembers[0].image}
                                        alt={t(teamMembers[0].nameKey)}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <span className="font-bold text-xl text-gray-900 dark:text-white font-display mb-1">
                                    {t(teamMembers[0].nameKey)}
                                </span>
                                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold text-xs uppercase tracking-wider shadow-md">
                                    {t(teamMembers[0].roleKey)}
                                </span>
                                <span className="text-xs text-gray-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Click to learn more
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Other Team Members - Equal sizing */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {teamMembers.slice(1).map((member, index) => (
                            <motion.div
                                key={member.nameKey}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative cursor-pointer"
                                onClick={() => setSelectedMember(member)}
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 rounded-2xl transform group-hover:translate-y-2 transition-transform duration-300 -z-10" />
                                <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100/50 dark:border-gray-700/50 hover:border-violet-200 dark:hover:border-violet-700">
                                    <div className="w-18 h-18 mb-3 rounded-full overflow-hidden transform group-hover:scale-110 transition-transform duration-300 shadow-lg ring-4 ring-primary/20 group-hover:ring-primary/50" style={{ width: '72px', height: '72px' }}>
                                        <img
                                            src={member.image}
                                            alt={t(member.nameKey)}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-bold text-base text-gray-900 dark:text-white font-display mb-1">
                                        {t(member.nameKey)}
                                    </span>
                                    <span className="text-primary font-bold text-xs uppercase tracking-wider">
                                        {t(member.roleKey)}
                                    </span>
                                    <span className="text-xs text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        Click to learn more
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Voice Credits */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="mt-24 text-center max-w-3xl mx-auto p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/50 border border-dashed border-gray-300 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-8 uppercase tracking-widest">
                            {t('about.voiceCredits')}
                        </h3>
                        <div className="flex flex-wrap justify-center gap-12">
                            <div className="flex flex-col items-center">
                                <span className="text-lg font-bold text-gray-800 dark:text-white">
                                    Poornapradnya M Janivarad
                                </span>
                                <span className="text-sm font-medium text-primary mt-1 px-3 py-1 rounded-full bg-primary/10">Kannada</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-lg font-bold text-gray-800 dark:text-white">
                                    Preeti S Toragal
                                </span>
                                <span className="text-sm font-medium text-primary mt-1 px-3 py-1 rounded-full bg-primary/10">Hindi</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-lg font-bold text-gray-800 dark:text-white">
                                    N Kashvi
                                </span>
                                <span className="text-sm font-medium text-primary mt-1 px-3 py-1 rounded-full bg-primary/10">English</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="font-display text-3xl md:text-4xl text-gray-900 dark:text-white font-bold mb-6">
                        {t('about.ctaTitle')}
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                        {t('about.ctaDescription')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/assessment"
                            className="px-8 py-3 rounded-full bg-primary text-white hover:bg-teal-700 font-bold transition-all"
                        >
                            {t('about.ctaTakeAssessment')}
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold transition-all"
                        >
                            {t('about.ctaPartner')}
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Team Member Modal - Magical Edition */}
            <AnimatePresence>
                {selectedMember && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
                        onClick={() => setSelectedMember(null)}
                    >
                        {/* Floating Sparkle Particles */}
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{
                                    opacity: 0,
                                    scale: 0,
                                    x: 0,
                                    y: 0
                                }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0, 1, 0],
                                    x: (Math.random() - 0.5) * 400,
                                    y: (Math.random() - 0.5) * 400
                                }}
                                transition={{
                                    duration: 1.5 + Math.random(),
                                    delay: Math.random() * 0.5,
                                    ease: "easeOut"
                                }}
                                className="absolute pointer-events-none"
                                style={{
                                    left: '50%',
                                    top: '50%',
                                    width: 4 + Math.random() * 8,
                                    height: 4 + Math.random() * 8,
                                    borderRadius: '50%',
                                    background: `radial-gradient(circle, ${['#FFD700', '#FF69B4', '#00CED1', '#9370DB', '#FF6B6B', '#4ECDC4'][Math.floor(Math.random() * 6)]
                                        } 0%, transparent 70%)`
                                }}
                            />
                        ))}

                        {/* Floating Ambient Orbs */}
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={`orb-${i}`}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: [0.3, 0.6, 0.3],
                                    scale: [0.8, 1.2, 0.8],
                                    x: [0, (Math.random() - 0.5) * 100, 0],
                                    y: [0, (Math.random() - 0.5) * 100, 0]
                                }}
                                transition={{
                                    duration: 4 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: i * 0.3
                                }}
                                className="absolute pointer-events-none"
                                style={{
                                    left: `${20 + Math.random() * 60}%`,
                                    top: `${20 + Math.random() * 60}%`,
                                    width: 100 + Math.random() * 100,
                                    height: 100 + Math.random() * 100,
                                    borderRadius: '50%',
                                    background: `radial-gradient(circle, ${['rgba(147, 112, 219, 0.3)', 'rgba(0, 206, 209, 0.3)', 'rgba(255, 105, 180, 0.3)'][i % 3]
                                        } 0%, transparent 70%)`,
                                    filter: 'blur(20px)'
                                }}
                            />
                        ))}

                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, rotateY: -15 }}
                            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                            exit={{ scale: 0.5, opacity: 0, rotateY: 15 }}
                            transition={{
                                type: 'spring',
                                damping: 20,
                                stiffness: 300,
                                mass: 0.8
                            }}
                            className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 w-full max-w-lg shadow-2xl relative overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Animated Aurora Background */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="absolute top-0 left-0 right-0 h-40 overflow-hidden"
                            >
                                <motion.div
                                    animate={{
                                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                    }}
                                    transition={{
                                        duration: 8,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    className="absolute inset-0"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.4), rgba(0, 206, 209, 0.4), rgba(255, 105, 180, 0.4), rgba(255, 215, 0, 0.4), rgba(147, 112, 219, 0.4))',
                                        backgroundSize: '400% 400%',
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-gray-900" />
                            </motion.div>

                            {/* Glowing Ring Behind Photo */}
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: [1, 1.1, 1], opacity: 1 }}
                                transition={{
                                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                                    opacity: { duration: 0.5 }
                                }}
                                className="absolute left-1/2 -translate-x-1/2 top-16 w-36 h-36 sm:w-40 sm:h-40 rounded-full"
                                style={{
                                    background: 'conic-gradient(from 0deg, #FFD700, #FF69B4, #00CED1, #9370DB, #FFD700)',
                                    filter: 'blur(15px)',
                                    opacity: 0.6
                                }}
                            />

                            {/* Close button with hover effect */}
                            <motion.button
                                initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setSelectedMember(null)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-20 shadow-lg"
                            >
                                <span className="material-icons text-gray-600 dark:text-gray-400">close</span>
                            </motion.button>

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center text-center">
                                {/* Photo with magical entrance */}
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{
                                        type: 'spring',
                                        damping: 15,
                                        stiffness: 200,
                                        delay: 0.1
                                    }}
                                    className="relative mb-4 -mt-2"
                                >
                                    {/* Sparkle icons around photo */}
                                    {[...Array(6)].map((_, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{
                                                scale: [0, 1.2, 1],
                                                opacity: [0, 1, 0.8]
                                            }}
                                            transition={{
                                                delay: 0.5 + i * 0.1,
                                                duration: 0.5
                                            }}
                                            className="absolute text-yellow-400"
                                            style={{
                                                left: '50%',
                                                top: '50%',
                                                transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-70px)`,
                                                fontSize: 12 + Math.random() * 8
                                            }}
                                        >
                                            ✦
                                        </motion.span>
                                    ))}

                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-white dark:ring-gray-800 shadow-2xl relative"
                                    >
                                        <img
                                            src={selectedMember.image}
                                            alt={t(selectedMember.nameKey)}
                                            className="w-full h-full object-cover"
                                        />
                                        {/* Shimmer effect */}
                                        <motion.div
                                            initial={{ x: '-100%' }}
                                            animate={{ x: '200%' }}
                                            transition={{
                                                duration: 1.5,
                                                delay: 0.5,
                                                ease: "easeInOut"
                                            }}
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                            style={{ width: '50%' }}
                                        />
                                    </motion.div>
                                </motion.div>

                                {/* Name with typewriter-like reveal */}
                                <motion.h3
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                                    className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white font-display mb-1"
                                >
                                    {t(selectedMember.nameKey)}
                                </motion.h3>

                                {/* Role badge with pop effect */}
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
                                    className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs uppercase tracking-wider mb-4 shadow-lg"
                                >
                                    {t(selectedMember.roleKey)}
                                </motion.span>

                                {/* Animated Divider */}
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: 64 }}
                                    transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
                                    className="h-1 bg-gradient-to-r from-primary via-purple-500 to-secondary rounded-full mb-6"
                                />

                                {/* About section with staggered reveal */}
                                <div className="space-y-6 w-full">
                                    <motion.div
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
                                        className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 p-4 rounded-2xl"
                                    >
                                        <h4 className="text-sm font-semibold text-primary dark:text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                                            <span className="material-icons text-sm">person</span>
                                            About
                                        </h4>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                            {t(selectedMember.bioKey)}
                                        </p>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.7, type: 'spring', stiffness: 100 }}
                                        className="bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 p-4 rounded-2xl relative"
                                    >
                                        {/* Quote marks decoration */}
                                        <span className="absolute -top-2 -left-1 text-4xl text-primary/20 font-serif">"</span>
                                        <span className="absolute -bottom-4 -right-1 text-4xl text-primary/20 font-serif">"</span>

                                        <h4 className="text-sm font-semibold text-primary dark:text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                                            <span className="material-icons text-sm">format_quote</span>
                                            Words About Sattva
                                        </h4>
                                        <p className="text-gray-700 dark:text-gray-200 leading-relaxed italic">
                                            {t(selectedMember.wordsKey)}
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Bottom sparkle decoration */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.9 }}
                                    className="flex gap-2 mt-6 text-yellow-400"
                                >
                                    {['✦', '★', '✦'].map((star, i) => (
                                        <motion.span
                                            key={i}
                                            animate={{
                                                scale: [1, 1.3, 1],
                                                rotate: [0, 10, -10, 0]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.2
                                            }}
                                            className="text-lg"
                                        >
                                            {star}
                                        </motion.span>
                                    ))}
                                </motion.div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
