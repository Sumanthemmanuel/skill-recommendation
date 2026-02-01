import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import ScrollCardStack from '../components/ui/ScrollCardStack';
import VisitorCounter from '../components/ui/VisitorCounter';
import TherapeuticHero3D from '../components/ui/TherapeuticHero3D';

// Quote images
import quote1 from '../assets/quote-1.jpg';
import quote2 from '../assets/quote-2.jpg';
import quote3 from '../assets/quote-3.jpg';
import quote4 from '../assets/quote-4.jpg';

// Card data for scroll animation
const quoteCards = [
    { src: quote1, alt: "Don't give a thousand thoughts to one single worry" },
    { src: quote2, alt: "Don't compare yourself with anyone; your path is unique" },
    { src: quote3, alt: "Better days are coming. Just hold on a little longer" },
    { src: quote4, alt: "Your calm mind is the ultimate weapon against your challenges" },
];

export default function Home() {
    const { t } = useTranslation();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true);

    // Handle video ended - force replay as backup for loop
    const handleVideoEnded = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play().catch(() => {
                // Autoplay might be blocked, user needs to interact
            });
        }
    };

    // Handle video time update for seamless looping
    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const video = videoRef.current;
            // When video is near the end (within 0.5 seconds), restart for seamless loop
            if (video.duration - video.currentTime < 0.5 && video.duration > 0) {
                video.currentTime = 0;
            }
        }
    };

    const toggleSound = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
            // If unmuting, ensure video is playing
            if (!videoRef.current.muted) {
                videoRef.current.play().catch(() => {
                    // Handle autoplay restrictions
                });
            }
        }
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section with Video Background */}
            <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
                {/* Video Background - Infinite Loop with Audio */}
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/hero-mountain-lake-new.jpg"
                    className="absolute inset-0 w-full h-full object-cover"
                    onEnded={handleVideoEnded}
                    onTimeUpdate={handleTimeUpdate}
                    style={{
                        willChange: 'transform',
                        backfaceVisibility: 'hidden'
                    }}
                >
                    <source src="/hero-video.mp4" type="video/mp4" />
                </video>
                {/* Fallback Image for browsers that don't support video */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-10"
                    style={{ backgroundImage: "url('/hero-mountain-lake-new.jpg')" }}
                />
                {/* 3D Therapeutic Animation Layer */}
                <TherapeuticHero3D />
                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/40" />
                {/* Watermark Cover - Bottom Left */}
                <div className="absolute bottom-0 left-0 w-64 h-32 bg-gradient-to-tr from-black/90 via-black/60 to-transparent" />
                {/* Watermark Cover - Bottom Right */}
                <div className="absolute bottom-0 right-0 w-64 h-32 bg-gradient-to-tl from-black/90 via-black/60 to-transparent" />
                {/* Gradient overlay for smooth transition */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                {/* Top gradient for natural blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/30" />

                {/* Sound Toggle Button */}
                <motion.button
                    onClick={toggleSound}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute bottom-6 right-6 z-20 flex items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300 shadow-lg"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                    <span className="material-icons text-xl">
                        {isMuted ? 'volume_off' : 'volume_up'}
                    </span>
                    <span className="text-sm font-medium">
                        {isMuted ? 'Sound On' : 'Sound Off'}
                    </span>
                </motion.button>


                <div className="relative z-10 text-center max-w-4xl mx-auto">
                    {/* Logo */}
                    <div>
                        <img
                            src="/logo.png"
                            alt="Sattva Logo"
                            className="w-32 h-32 md:w-48 md:h-48 mx-auto rounded-full shadow-2xl shadow-black/30 mb-8 border-2 border-white/20"
                        />
                    </div>

                    {/* Title */}
                    <h1 className="font-display text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
                        {t('common.appName')}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-2xl md:text-3xl text-primary font-medium mb-8 drop-shadow-md">
                        {t('common.tagline')}
                    </p>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-12 leading-relaxed drop-shadow-sm">
                        {t('home.description')}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/disclaimer"
                            className="group px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-full shadow-lg hover:shadow-xl shadow-primary/40 flex items-center gap-2 transition-all duration-300"
                        >
                            <span className="material-icons">psychology</span>
                            {t('home.takeAssessment')}
                            <span className="material-icons">arrow_forward</span>
                        </Link>
                        <Link
                            to="/about"
                            className="px-8 py-4 border-2 border-white/50 text-white hover:bg-white/20 font-bold rounded-full backdrop-blur-sm transition-all duration-300"
                        >
                            {t('home.learnMore')}
                        </Link>
                    </div>

                    {/* Visitor Counter */}
                    <VisitorCounter />
                </div>
            </div>


            {/* Heroic Quote Section */}
            <section className="min-h-screen relative bg-gradient-to-b from-gray-900 via-gray-800 to-black overflow-hidden flex items-center justify-center">
                {/* Animated Background Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-primary/20 rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [0, -30, 0],
                                opacity: [0.2, 0.8, 0.2],
                                scale: [1, 1.5, 1],
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>

                {/* Glowing orbs background */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
                        animate={{
                            scale: [1.2, 1, 1.2],
                            opacity: [0.4, 0.2, 0.4],
                        }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                {/* Quote Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                    {/* Decorative Quote Mark */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "backOut" }}
                        className="mb-8"
                    >
                        <span className="text-8xl md:text-9xl text-primary/30 font-serif">"</span>
                    </motion.div>

                    {/* Main Quote */}
                    <motion.h2
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                        className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8"
                    >
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="text-gray-300"
                        >
                            {t('home.heroQuote.line1')}
                        </motion.span>
                        <br />
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.9 }}
                            className="text-primary"
                        >
                            {t('home.heroQuote.line2')}
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 1.3 }}
                            className="text-white"
                        >
                            {" "}—{" "}
                        </motion.span>
                        <br />
                        <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 1.6, type: "spring", bounce: 0.3 }}
                            className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
                        >
                            {t('home.heroQuote.line3')}
                        </motion.span>
                    </motion.h2>

                    {/* Glowing Line Divider */}
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        whileInView={{ width: "200px", opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 2, ease: "easeOut" }}
                        className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8"
                    />

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 2.3 }}
                        className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
                    >
                        {t('home.heroQuote.subtitle')}
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 2.6 }}
                        className="mt-12"
                    >
                        <Link
                            to="/disclaimer"
                            className="group relative inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-primary via-primary/90 to-secondary hover:from-primary/90 hover:via-secondary hover:to-secondary text-white font-bold text-lg rounded-full shadow-2xl shadow-primary/40 hover:shadow-secondary/60 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                        >
                            {/* Glossy shine overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                            {/* Icon with glass container */}
                            <motion.span
                                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm shadow-inner border border-white/30 group-hover:bg-white/30 transition-all duration-300"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <span className="material-icons text-xl drop-shadow-lg">favorite</span>
                            </motion.span>

                            <span className="relative z-10 drop-shadow-md">{t('home.heroQuote.cta')}</span>

                            {/* Arrow icon with glass container */}
                            <motion.span
                                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm shadow-inner border border-white/30 group-hover:bg-white/30 transition-all duration-300"
                                animate={{ x: [0, 4, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <span className="material-icons text-xl drop-shadow-lg">arrow_forward</span>
                            </motion.span>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Scroll Card Stack Section */}
            <ScrollCardStack cards={quoteCards} />

            {/* Features Section */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Aurora Background */}
                <div className="absolute inset-0 bg-aurora" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/90 dark:from-gray-900/95 dark:via-transparent dark:to-gray-900/95" />

                {/* Decorative Blobs - Calming colors */}
                <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-purple-200/30 dark:bg-purple-900/15 blur-3xl animate-blob" />
                <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-teal-200/30 dark:bg-teal-900/15 blur-3xl animate-blob animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-200/20 dark:bg-blue-900/10 blur-3xl animate-blob animation-delay-4000" />
                <div className="max-w-6xl mx-auto relative z-10">
                    <h2 className="font-display text-4xl md:text-5xl text-center text-gray-900 dark:text-white font-bold mb-16">
                        {t('home.whyChoose')}
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: 'self_improvement',
                                titleKey: 'home.featureAssessment',
                                descriptionKey: 'home.featureAssessmentDesc',
                                gradient: 'from-lavender via-periwinkle to-primary',
                                bg: 'bg-gradient-to-br from-lavender-light/30 to-sky-light/30 dark:from-lavender/10 dark:to-sky/10',
                                border: 'border-lavender-light/50 dark:border-lavender/30',
                                glow: 'hover:shadow-lavender-light/40 dark:hover:shadow-lavender/20'
                            },
                            {
                                icon: 'favorite',
                                titleKey: 'home.featureSupport',
                                descriptionKey: 'home.featureSupportDesc',
                                gradient: 'from-blush via-peach to-peach-light',
                                bg: 'bg-gradient-to-br from-blush/20 to-peach-light/30 dark:from-blush/10 dark:to-peach/10',
                                border: 'border-blush/30 dark:border-blush/20',
                                glow: 'hover:shadow-blush/30 dark:hover:shadow-blush/15'
                            },
                            {
                                icon: 'security',
                                titleKey: 'home.featureSafe',
                                descriptionKey: 'home.featureSafeDesc',
                                gradient: 'from-mint via-sage to-mint-light',
                                bg: 'bg-gradient-to-br from-mint/20 to-sage/20 dark:from-mint/10 dark:to-sage/10',
                                border: 'border-mint/30 dark:border-mint/20',
                                glow: 'hover:shadow-mint/30 dark:hover:shadow-mint/15'
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`relative p-8 rounded-3xl ${feature.bg} border ${feature.border} shadow-lg hover:shadow-2xl ${feature.glow} transition-all duration-500 group overflow-hidden backdrop-blur-sm hover-lift`}
                            >
                                {/* Hover Gradient Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-6 shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
                                    <span className="material-icons text-3xl">{feature.icon}</span>
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                    {t(feature.titleKey)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                    {t(feature.descriptionKey)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Assessment Portal Section - Visible to All */}
            <section className="py-24 px-6 relative overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={`team-particle-${i}`}
                            className="absolute w-1 h-1 bg-primary/30 rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [0, -20, 0],
                                opacity: [0.2, 0.6, 0.2],
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                            }}
                        />
                    ))}
                </div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative p-8 md:p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group"
                    >
                        {/* Gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Security Badge */}
                        <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full">
                            <span className="material-icons text-amber-400 text-sm">lock</span>
                            <span className="text-amber-300 text-xs font-medium">Authorized Access Only</span>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-8">
                            {/* Icon */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.05, 1],
                                    rotate: [0, 2, -2, 0]
                                }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center shadow-lg shadow-primary/30"
                            >
                                <span className="material-icons text-5xl text-white">assessment</span>
                            </motion.div>

                            {/* Content */}
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                                    Team Competency Assessment
                                </h3>
                                <p className="text-gray-300 text-lg mb-2">
                                    Internal evaluation portal for Sattva Edu team members
                                </p>
                                <p className="text-gray-400 text-sm">
                                    25 questions • 45 minutes • Proctored environment • One-time assessment
                                </p>
                            </div>

                            {/* CTA Button */}
                            <Link
                                to="/team-login"
                                className="flex-shrink-0 group/btn relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1"
                            >
                                <span className="material-icons">login</span>
                                Access Portal
                                <motion.span
                                    className="material-icons"
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    arrow_forward
                                </motion.span>
                            </Link>
                        </div>

                        {/* Info Footer */}
                        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-green-400 text-base">verified_user</span>
                                Secure Login
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-blue-400 text-base">videocam</span>
                                Webcam Proctoring
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-purple-400 text-base">timer</span>
                                Time Tracked
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-amber-400 text-base">workspace_premium</span>
                                Role Allocation
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 relative overflow-hidden">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="relative p-10 md:p-14 rounded-3xl bg-gradient-to-r from-primary via-lavender to-mint text-white shadow-2xl shadow-primary/20 overflow-hidden group">
                        {/* Animated shimmer overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                            {t('home.readyToBegin')}
                        </h2>
                        <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
                            {t('home.readyDescription')}
                        </p>
                        <Link
                            to="/disclaimer"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-gray-100 font-bold rounded-full shadow-lg"
                        >
                            <span className="material-icons">spa</span>
                            {t('home.startAssessment')}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
