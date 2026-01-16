import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

// Import team member images
import teamLeadImg from '../assets/team-lead.jpeg';
import outreachLeadImg from '../assets/outreach-lead.jpeg';
import researchLeadImg from '../assets/research-lead.jpeg';
import legalLeadImg from '../assets/leaga-lead.jpeg';
import culturalLeadImg from '../assets/cultural-lead.jpeg';

interface TeamMember {
    image: string;
    nameKey: string;
    roleKey: string;
    bioKey: string;
    projectWords: string;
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
            projectWords: 'Sattva began as a vision to bridge the gap between students struggling silently and the help they deserve. As team lead, I ensure we stay true to our mission: making mental health support accessible, stigma-free, and culturally relevant for every Indian student.'
        },
        {
            image: outreachLeadImg,
            nameKey: 'about.teamMember2Name',
            roleKey: 'about.teamMember2Role',
            bioKey: 'about.teamMember2Bio',
            projectWords: 'My role is to take Sattva beyond screens into schools and communities. I believe real change happens through conversations, workshops, and building peer support networks where students feel safe to share.'
        },
        {
            image: researchLeadImg,
            nameKey: 'about.teamMember3Name',
            roleKey: 'about.teamMember3Role',
            bioKey: 'about.teamMember3Bio',
            projectWords: 'Every question in our assessment is backed by psychological research. I work to ensure our methodology is scientifically sound while remaining culturally sensitive to the unique challenges Indian students face.'
        },
        {
            image: legalLeadImg,
            nameKey: 'about.teamMember4Name',
            roleKey: 'about.teamMember4Role',
            bioKey: 'about.teamMember4Bio',
            projectWords: 'Protecting user privacy and ensuring compliance with mental health regulations is my priority. I ensure Sattva operates ethically and transparently, building trust with every student we serve.'
        },
        {
            image: culturalLeadImg,
            nameKey: 'about.teamMember5Name',
            roleKey: 'about.teamMember5Role',
            bioKey: 'about.teamMember5Bio',
            projectWords: 'India is diverse, and so are its students. I ensure our platform speaks to students in their language, respects their cultural context, and feels welcoming to everyone regardless of background.'
        }
    ];


    return (
        <div className="min-h-screen pt-24 relative">
            {/* Background Image */}
            <div
                className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
                style={{ backgroundImage: "url('/about-bg.jpg')" }}
            />
            {/* Overlay for readability with calming gradient */}
            <div className="fixed inset-0 bg-gradient-to-br from-white/60 via-purple-50/30 to-teal-50/30 dark:from-gray-900/70 dark:via-purple-950/30 dark:to-teal-950/30 -z-10" />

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

            {/* Story Section */}
            <section className="py-20 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-aurora opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-purple-50/60 to-pink-50/80 dark:from-indigo-950/60 dark:via-purple-950/40 dark:to-pink-950/60" />

                {/* Decorative Blobs */}
                <div className="absolute top-10 right-10 w-64 h-64 bg-rose-200/40 dark:bg-rose-900/20 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-10 left-10 w-64 h-64 bg-violet-200/40 dark:bg-violet-900/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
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

            {/* Values */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-20 left-0 w-72 h-72 bg-purple-200/40 dark:bg-purple-900/20 rounded-full blur-3xl -z-10 animate-blob" />
                <div className="absolute bottom-20 right-0 w-72 h-72 bg-teal-200/40 dark:bg-teal-900/20 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100/30 dark:bg-blue-900/15 rounded-full blur-3xl -z-10 animate-blob animation-delay-4000" />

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

            {/* Team */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-white via-violet-50/30 to-gray-50 dark:from-gray-900 dark:via-violet-950/20 dark:to-black" />

                {/* Decorative elements */}
                <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-200/30 dark:bg-cyan-900/15 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-rose-200/30 dark:bg-rose-900/15 rounded-full blur-3xl" />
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

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
                    >
                        {teamMembers.map((member, index) => (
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
                                <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100/50 dark:border-gray-700/50 hover:border-violet-200 dark:hover:border-violet-700">
                                    <div className="w-20 h-20 mb-4 rounded-full overflow-hidden transform group-hover:scale-110 transition-transform duration-300 shadow-lg ring-4 ring-primary/20 group-hover:ring-primary/50">
                                        <img
                                            src={member.image}
                                            alt={t(member.nameKey)}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-bold text-lg text-gray-900 dark:text-white font-display mb-1">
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

            {/* Team Member Modal */}
            <AnimatePresence>
                {selectedMember && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        onClick={() => setSelectedMember(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 w-full max-w-lg shadow-2xl relative overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decorative gradient */}
                            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-primary/20 via-secondary/20 to-purple-500/20" />

                            {/* Close button */}
                            <button
                                onClick={() => setSelectedMember(null)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10"
                            >
                                <span className="material-icons text-gray-600 dark:text-gray-400">close</span>
                            </button>

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center text-center">
                                {/* Photo */}
                                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-white dark:ring-gray-800 shadow-xl mb-4 -mt-2">
                                    <img
                                        src={selectedMember.image}
                                        alt={t(selectedMember.nameKey)}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Name & Role */}
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white font-display mb-1">
                                    {t(selectedMember.nameKey)}
                                </h3>
                                <span className="text-primary font-bold text-sm uppercase tracking-wider mb-4">
                                    {t(selectedMember.roleKey)}
                                </span>

                                {/* Divider */}
                                <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />

                                {/* About section */}
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                                            About
                                        </h4>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                            {t(selectedMember.bioKey)}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                                            Words About Sattva
                                        </h4>
                                        <p className="text-gray-700 dark:text-gray-200 leading-relaxed italic">
                                            "{selectedMember.projectWords}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
