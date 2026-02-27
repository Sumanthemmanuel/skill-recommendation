import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import ScrollCardStack from '../components/ui/ScrollCardStack';

import TherapeuticHero3D from '../components/ui/TherapeuticHero3D';

// Quote images
import quote1 from '../assets/quote-1.jpg';
import quote2 from '../assets/quote-2.jpg';
import quote3 from '../assets/quote-3.jpg';
import quote4 from '../assets/quote-4.jpg';

import whiskGif from '../assets/Whisk_qwo4udn1gtnjhzyj1iymbjytazmjrtlmnmmj1yy.gif';

// Card data for scroll animation
const quoteCards = [
    { src: quote1, alt: "Don't give a thousand thoughts to one single worry" },
    { src: quote2, alt: "Don't compare yourself with anyone; your path is unique" },
    { src: quote3, alt: "Better days are coming. Just hold on a little longer" },
    { src: quote4, alt: "Your calm mind is the ultimate weapon against your challenges" },
];

const MagneticButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current!.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    const { x, y } = position;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default function Home() {
    const { t } = useTranslation();
    const videoRef = useRef<HTMLVideoElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const [isMuted, setIsMuted] = useState(true);

    // Main Hero Parallax
    const { scrollYProgress: heroScroll } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const heroScale = useTransform(heroScroll, [0, 1], [1, 0.85]);
    const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0]);
    const heroContentY = useTransform(heroScroll, [0, 1], [0, 150]);
    const videoScale = useTransform(heroScroll, [0, 1], [1, 1.15]);

    // Multi-layered parallax factors
    const layer1Y = useTransform(heroScroll, [0, 1], [0, -50]);
    const layer2Y = useTransform(heroScroll, [0, 1], [0, -120]);
    const layer3Y = useTransform(heroScroll, [0, 1], [0, -200]);

    // Scrolling animation for whisk gif
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);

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

    const { scrollYProgress: smoothProgress } = useScroll();
    const scaleX = useSpring(smoothProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 overflow-x-hidden">
            {/* Ultra-Premium Scroll Progress */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-emerald-400 to-teal-500 z-[100] origin-left"
                style={{ scaleX }}
            />

            {/* Hero Section with Video Background */}
            <div ref={heroRef} className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
                {/* Video Background - Infinite Loop with Audio */}
                <motion.video
                    style={{ scale: videoScale }}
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
                >
                    <source src="/hero-video.mp4" type="video/mp4" />
                </motion.video>
                {/* Fallback Image for browsers that don't support video */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-10"
                    style={{ backgroundImage: "url('/hero-mountain-lake-new.jpg')" }}
                />
                {/* 3D Therapeutic Animation Layer with Parallax */}
                <motion.div style={{ y: layer1Y }} className="absolute inset-0 pointer-events-none">
                    <TherapeuticHero3D />
                </motion.div>

                {/* Parallax Orbs */}
                <motion.div style={{ y: layer2Y }} className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[20%] left-[15%] w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
                    <div className="absolute bottom-[25%] right-[10%] w-80 h-80 bg-teal-500/10 rounded-full blur-[120px]" />
                </motion.div>

                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/45" />

                {/* Watermark Cover - Bottom Left */}
                <div className="absolute bottom-0 left-0 w-64 h-32 bg-gradient-to-tr from-black/90 via-black/60 to-transparent" />
                {/* Watermark Cover - Bottom Right */}
                <div className="absolute bottom-0 right-0 w-64 h-32 bg-gradient-to-tl from-black/90 via-black/60 to-transparent" />
                {/* Gradient overlay for smooth transition */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />
                {/* Top gradient for natural blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/40" />

                {/* Sound Toggle Button */}
                <motion.button
                    onClick={toggleSound}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute bottom-10 right-10 z-30 flex items-center gap-2 px-4 py-3 liquid-glass-btn rounded-full text-white shadow-lg"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                    <span className="material-icons text-xl">
                        {isMuted ? 'volume_off' : 'volume_up'}
                    </span>
                    <span className="text-sm font-medium">
                        {isMuted ? 'Sound On' : 'Sound Off'}
                    </span>
                </motion.button>


                <motion.div
                    style={{ scale: heroScale, opacity: heroOpacity, y: heroContentY }}
                    className="relative z-10 text-center max-w-4xl mx-auto"
                >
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
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <MagneticButton>
                            <Link
                                to="/disclaimer"
                                className="group px-10 py-5 bg-primary hover:bg-primary/95 text-white font-bold rounded-2xl shadow-2xl shadow-primary/40 flex items-center gap-3 transition-all duration-300"
                            >
                                <span className="material-icons text-2xl">psychology</span>
                                <span className="text-lg uppercase tracking-widest">{t('home.takeAssessment')}</span>
                                <motion.span
                                    className="material-icons text-2xl"
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                >
                                    arrow_forward
                                </motion.span>
                            </Link>
                        </MagneticButton>
                        <MagneticButton>
                            <Link
                                to="/about"
                                className="px-10 py-5 border-2 border-white/30 text-white hover:bg-white/10 font-bold rounded-2xl backdrop-blur-md transition-all duration-300 uppercase tracking-widest text-lg"
                            >
                                {t('home.learnMore')}
                            </Link>
                        </MagneticButton>
                    </motion.div>
                </motion.div>

                {/* Glass Navigation Dock */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 1, type: "spring" }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 hidden md:block"
                >
                    <div className="flex items-center gap-2 p-2 liquid-glass-dark liquid-glass-shine rounded-[2rem] shadow-2xl shadow-black/50">
                        {['Framework', 'Impact', 'Mission'].map((item, i) => (
                            <button
                                key={item}
                                onClick={() => {
                                    const el = document.getElementById(item.toLowerCase());
                                    el?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="px-6 py-3 text-xs font-black text-white/60 hover:text-white uppercase tracking-[0.2em] transition-colors rounded-full hover:bg-white/5"
                            >
                                {item}
                            </button>
                        ))}
                        <div className="w-[1px] h-4 bg-white/10 mx-2" />
                        <Link
                            to="/sattva-club"
                            className="px-6 py-3 text-xs font-black text-primary uppercase tracking-[0.2em] transition-all rounded-full hover:bg-primary/10"
                        >
                            Sattva Club
                        </Link>
                    </div>
                </motion.div>
            </div>


            {/* Heroic Quote Section */}
            <section id="impact" className="min-h-screen relative bg-gradient-to-b from-gray-900 via-gray-800 to-black overflow-hidden flex items-center justify-center py-24">
                {/* Reveal Wrap */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 w-full"
                >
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
                </motion.div>
            </section>

            {/* Scroll Card Stack Section */}
            <ScrollCardStack cards={quoteCards} />

            {/* Features Section */}
            <section className="py-24 px-6 relative overflow-hidden bg-white/50 dark:bg-gray-950/50">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl mx-auto relative z-10"
                >
                    {/* Aurora Background */}
                    <div className="absolute inset-0 bg-aurora opacity-30" />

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
                </motion.div>
            </section>

            {/* Team Assessment Portal Section */}
            <section className="py-24 px-6 relative overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto relative z-10"
                >
                    <div className="relative p-8 md:p-12 rounded-3xl liquid-glass-dark liquid-glass-shine liquid-glass-border shadow-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <motion.div
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center shadow-lg"
                            >
                                <span className="material-icons text-5xl text-white">assessment</span>
                            </motion.div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Team Assessment Portal</h3>
                                <p className="text-gray-300 text-lg">Internal evaluation for Sattva Edu members.</p>
                            </div>
                            <Link to="/team-login" className="px-8 py-4 bg-white text-gray-950 font-bold rounded-xl shadow-lg transition-transform hover:-translate-y-1">
                                Access Portal
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Sattva Club Coming Soon Section */}
            <section ref={sectionRef} className="py-24 px-6 relative overflow-hidden bg-slate-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <h2 className="font-display text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                            Elevate Your Experience with <span className="text-primary">Sattva Club</span>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            Join our exclusive community for premium mental health experiences.
                        </p>
                        <Link to="/sattva-club" className="inline-flex items-center gap-3 px-8 py-4 bg-gray-950 dark:bg-white dark:text-gray-900 text-white font-bold rounded-2xl shadow-xl transition-all hover:-translate-y-1">
                            Explore Sattva Club <span className="material-icons">open_in_new</span>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative flex items-center justify-center"
                    >
                        <motion.div style={{ rotate, scale }} className="relative w-full max-w-md aspect-square">
                            <motion.img src={whiskGif} alt="Sattva Whisk" className="w-full h-full object-contain rounded-3xl shadow-2xl" />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Ready to Begin Section */}
            <section className="py-24 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-5xl mx-auto text-center"
                >
                    <div className="relative p-12 md:p-20 rounded-[3rem] bg-gradient-to-r from-primary to-brand-light text-white shadow-2xl shadow-primary/20 overflow-hidden group">
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic mb-8 italic">{t('home.readyToBegin')}</h2>
                        <MagneticButton className="inline-block">
                            <Link to="/disclaimer" className="inline-flex items-center gap-4 px-12 py-6 bg-white text-primary font-black uppercase tracking-widest rounded-2xl shadow-xl transition-transform hover:scale-105">
                                <span className="material-icons text-2xl">spa</span>
                                {t('home.startAssessment')}
                            </Link>
                        </MagneticButton>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
