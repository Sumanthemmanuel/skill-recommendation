import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    clubStructure,
    registrationChecklist,
    sessionStructure,
    groundRules
} from '../data/sattvaClubData';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { type RegistrationDraft } from '../lib/registrationService';
import SattvaClubChat from '../components/ui/SattvaClubChat';

const SattvaClub: React.FC = () => {
    const [view, setView] = useState<'home' | 'chat'>('home');
    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        if (typeof window !== 'undefined') {
            return (localStorage.getItem('sattva-club-theme') as 'dark' | 'light') || 'dark';
        }
        return 'dark';
    });
    const isDark = theme === 'dark';
    const [membership, setMembership] = useState<RegistrationDraft | null>(null);
    const [loading, setLoading] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Scroll-linked animations for the "soo good" experience
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Hero Shrink & Fade
    const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.85]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

    // Background mesh shift logic
    const meshHue = useTransform(scrollYProgress, [0, 1], [0, 30]);
    const meshSaturate = useTransform(scrollYProgress, [0, 0.5, 1], [100, 150, 100]);

    useEffect(() => {
        const checkStatus = async () => {
            const lastRegId = localStorage.getItem('last_registration_id');
            if (lastRegId && db) {
                setLoading(true);
                try {
                    const docRef = doc(db, 'club_registrations', lastRegId);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setMembership(docSnap.data() as RegistrationDraft);
                    }
                } catch (err) {
                    console.error("Error fetching membership status", err);
                } finally {
                    setLoading(false);
                }
            }
        };
        checkStatus();
    }, []);

    const toggleTheme = () => {
        const next = isDark ? 'light' : 'dark';
        setTheme(next);
        localStorage.setItem('sattva-club-theme', next);
    };

    const navPillItems = [
        { label: 'Chat', icon: 'chat_bubble_outline', action: () => setView('chat') },
        { label: 'Journal', icon: 'auto_stories', action: () => { } },
        { label: 'Resources', icon: 'local_hospital', action: () => { } }
    ];

    return (
        <div ref={containerRef} className={`min-h-screen relative overflow-x-hidden selection:text-emerald-900 sattva-club-scope transition-colors duration-500 ${isDark
            ? 'bg-slate-950 selection:bg-emerald-900'
            : 'bg-calm-mesh selection:bg-emerald-200'
            }`}>

            {/* Background Aurora Effect */}
            <motion.div
                style={{
                    filter: `hue-rotate(${meshHue.get()}deg) saturate(${meshSaturate.get()}%)`
                }}
                className="fixed inset-0 pointer-events-none"
            >
                <div className={`absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full blur-[120px] animate-pulse ${isDark ? 'bg-emerald-900/20' : 'bg-sky-200/30'
                    }`} />
                <div className={`absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full blur-[140px] ${isDark ? 'bg-purple-900/15' : 'bg-purple-200/20'
                    }`} />
            </motion.div>

            <AnimatePresence mode="wait">
                {view === 'home' ? (
                    <motion.div
                        key="home"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="relative z-10 flex flex-col"
                    >
                        {/* Header/Navbar */}
                        <header className={`sticky top-0 z-50 px-6 sm:px-12 py-4 flex justify-between items-center glass-header-mask transition-colors duration-500 ${isDark ? 'bg-slate-900/80 backdrop-blur-xl border-b border-white/5' : 'glass-calm'
                            }`}>
                            <Link to="/" className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center p-2 ${isDark ? 'bg-white/10' : 'glass-calm bg-white/40'
                                    }`}>
                                    <img src="/logo.png" alt="Sattva" className="w-full h-full object-contain" />
                                </div>
                                <span className={`text-xl font-bold tracking-tight flex flex-col ${isDark ? 'text-white' : 'text-slate-700'
                                    }`}>
                                    <span className="leading-none text-emerald-500">SATTVA</span>
                                    <span className={`text-[10px] uppercase tracking-widest font-black ${isDark ? 'text-gray-500' : 'text-slate-500'
                                        }`}>Circle</span>
                                </span>
                            </Link>

                            <div className="flex items-center gap-4 sm:gap-6">
                                {/* Theme toggle */}
                                <button
                                    onClick={toggleTheme}
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${isDark ? 'bg-white/10 text-amber-400 hover:bg-white/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                    aria-label="Toggle theme"
                                    title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                                >
                                    <span className="material-icons text-xl">
                                        {isDark ? 'light_mode' : 'dark_mode'}
                                    </span>
                                </button>

                                <div className={`hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-black ${isDark ? 'text-gray-500' : 'text-slate-500'
                                    }`}>
                                    <a href="#setup" className="hover:text-emerald-500 transition-colors">Setup</a>
                                    <a href="#framework" className="hover:text-emerald-500 transition-colors">Ritual</a>
                                </div>
                                <Link
                                    to="/register-hub"
                                    className={`px-6 py-2 font-bold text-xs uppercase tracking-widest transition-all shadow-sm ${isDark
                                        ? 'bg-emerald-600 text-white rounded-full hover:bg-emerald-500'
                                        : 'glass-calm-pill bg-white/60 text-slate-700 hover:bg-white/90'
                                        }`}
                                >
                                    Start Hub
                                </Link>
                            </div>
                        </header>

                        {/* Hero Section */}
                        <section className="min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center px-6 py-12 sm:pt-20 text-center relative">
                            <motion.div
                                style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.6 }}
                                className={`w-full max-w-2xl p-10 sm:p-20 rounded-[40px] sm:rounded-[60px] shadow-2xl relative transition-colors duration-500 ${isDark ? 'bg-slate-900/60 backdrop-blur-xl border border-white/5' : 'glass-calm'
                                    }`}
                            >
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-10 mx-auto animate-breathing ${isDark ? 'bg-emerald-500/20' : 'bg-emerald-100/50'
                                    }`}>
                                    <span className="material-icons text-emerald-500 text-4xl">psychology</span>
                                </div>

                                <h1 className={`text-4xl sm:text-6xl font-black mb-6 leading-tight tracking-tighter uppercase italic ${isDark ? 'text-white' : 'text-slate-800'
                                    }`}>
                                    BEYOND <br />
                                    <span className="text-emerald-500">PRESSURE.</span>
                                </h1>

                                <p className={`text-base sm:text-xl mb-8 sm:mb-12 leading-relaxed font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'
                                    }`}>
                                    Take a deep breath. A weightless space for <br className="hidden md:block" />
                                    <span className="text-emerald-500 font-bold">inner presence</span>. Built for the future.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setView('chat')}
                                        className={`px-10 py-5 transition-all flex items-center justify-center gap-3 group relative z-10 rounded-full font-bold ${isDark
                                            ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/25'
                                            : 'glass-calm-pill btn-chat-vibrant'
                                            }`}
                                    >
                                        Start Chatting
                                        <span className="material-icons transition-transform group-hover:translate-x-1">arrow_forward</span>
                                    </motion.button>

                                    <div className={`flex items-center gap-4 p-4 rounded-3xl ${isDark ? 'bg-white/5 border border-white/10' : 'glass-calm bg-white/20'
                                        }`}>
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                                                    <img src={`https://i.pravatar.cc/100?u=${i + 20}`} alt="User" />
                                                </div>
                                            ))}
                                        </div>
                                        <span className={`text-[10px] uppercase tracking-widest font-black ${isDark ? 'text-gray-500' : 'text-slate-500'
                                            }`}>Joining the movement</span>
                                    </div>
                                </div>

                                {/* Membership Badge */}
                                <AnimatePresence>
                                    {membership && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-12 inline-flex items-center gap-4 px-6 py-3 glass-calm-pill bg-white/30"
                                        >
                                            <div className={`w-2 h-2 rounded-full ${membership.status === 'approved' ? 'bg-green-500 animate-pulse' : 'bg-amber-500 animate-pulse'}`} />
                                            <div className="text-left">
                                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 leading-none mb-1">Status</p>
                                                <p className="text-xs font-black uppercase text-slate-700 leading-none">
                                                    {membership.status === 'approved' ? 'Membership Granted' : 'Processing Approvals...'}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </section>

                        {/* Phase 01: THE SETUP */}
                        <section id="setup" className="py-32 px-6">
                            <div className="max-w-7xl mx-auto">
                                <div className="grid lg:grid-cols-2 gap-20 items-center">
                                    <motion.div
                                        initial={{ opacity: 0, x: -50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                    >
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="w-10 h-[1px] bg-emerald-500" />
                                            <span className="text-emerald-500 font-black tracking-[0.4em] uppercase text-[10px]">Phase 01</span>
                                        </div>
                                        <h2 className={`text-5xl sm:text-7xl font-black mb-8 tracking-tighter uppercase italic ${isDark ? 'text-white' : 'text-slate-800'}`}>THE <br /><span className={isDark ? 'text-gray-600' : 'text-slate-400'}>SETUP.</span></h2>
                                        <p className={`text-xl leading-relaxed mb-12 font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                                            No complex tiers. No academic pressure. <br /> Just zero-cost, high-impact student energy.
                                        </p>

                                        <div className="grid gap-4">
                                            {registrationChecklist.map((item, idx) => (
                                                <div key={idx} className={`flex items-center gap-6 p-6 rounded-[2rem] transition-all group ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/5' : 'glass-calm hover:bg-white/40'
                                                    }`}>
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-emerald-500 shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-all ${isDark ? 'bg-white/10' : 'bg-white/50'
                                                        }`}>
                                                        <span className="material-icons text-xl">verified_user</span>
                                                    </div>
                                                    <span className={`font-bold text-xs uppercase tracking-widest ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                        className={`p-10 sm:p-16 rounded-[3rem] sm:rounded-[4rem] shadow-xl relative overflow-hidden transition-colors duration-500 ${isDark ? 'bg-slate-900/60 backdrop-blur-xl border border-white/5' : 'glass-calm'
                                            }`}
                                    >
                                        <div className="absolute top-0 right-0 p-8 opacity-[0.05]">
                                            <span className={`material-icons text-9xl rotate-12 ${isDark ? 'text-white' : 'text-slate-900'}`}>architecture</span>
                                        </div>
                                        <h3 className={`text-2xl font-black mb-12 tracking-tight uppercase italic ${isDark ? 'text-white' : 'text-slate-800'}`}>Core Structure</h3>
                                        <div className="space-y-10">
                                            {clubStructure.map((role, idx) => (
                                                <div key={idx} className="relative pl-6 border-l-2 border-emerald-500/20 hover:border-emerald-500 transition-colors">
                                                    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-3 gap-2">
                                                        <h4 className={`text-lg font-black uppercase tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>{role.role}</h4>
                                                        <span className={`w-fit text-[8px] font-black uppercase tracking-widest border px-3 py-1 rounded-full ${isDark ? 'text-gray-400 border-gray-700 bg-white/5' : 'text-slate-400 border-slate-200 bg-white/50'
                                                            }`}>
                                                            {role.selection}
                                                        </span>
                                                    </div>
                                                    <p className={`text-sm leading-relaxed font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{role.responsibility}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </section>

                        {/* Phase 02: THE RITUAL */}
                        <section id="framework" className={`py-32 px-6 ${isDark ? 'bg-slate-900/30' : 'bg-slate-50/20'}`}>
                            <div className="max-w-[90rem] mx-auto">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-center mb-24"
                                >
                                    <span className="text-emerald-500 font-black tracking-[0.5em] uppercase text-[10px] mb-4 block">Phase 02</span>
                                    <h2 className={`text-6xl sm:text-8xl font-black tracking-tighter uppercase italic leading-none ${isDark ? 'text-white' : 'text-slate-800'}`}>
                                        THE <span className="text-emerald-500">RITUAL.</span>
                                    </h2>
                                    <p className={`mt-8 text-lg sm:text-xl font-bold uppercase tracking-[0.2em] max-w-2xl mx-auto ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                                        Precision engineered for absolute decompression.
                                    </p>
                                </motion.div>

                                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
                                    {sessionStructure.map((session, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            className={`p-10 aspect-square flex flex-col justify-end group rounded-[3rem] sm:rounded-[4rem] transition-all border ${isDark
                                                    ? 'bg-white/5 border-white/5 hover:bg-emerald-500/10'
                                                    : 'glass-calm border-white/50 hover:bg-emerald-50/30'
                                                }`}
                                        >
                                            <div className="mb-6">
                                                <span className="text-emerald-500 font-black text-2xl tracking-tighter">{session.time}</span>
                                            </div>
                                            <h3 className={`text-2xl font-black mb-4 uppercase tracking-tighter leading-none group-hover:-translate-y-1 transition-transform ${isDark ? 'text-white' : 'text-slate-800'}`}>{session.segment}</h3>
                                            <p className={`text-xs leading-relaxed font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{session.detail}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Ground Protocol */}
                                <div className={`max-w-5xl mx-auto rounded-[4rem] p-12 sm:p-24 shadow-2xl relative overflow-hidden backdrop-blur-3xl border transition-colors duration-500 ${isDark ? 'bg-slate-900/40 border-white/5' : 'glass-calm border-white/40'
                                    }`}>
                                    <div className="grid md:grid-cols-2 gap-16 items-center">
                                        <div>
                                            <div className="flex items-center gap-6 mb-12">
                                                <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg">
                                                    <span className="material-icons text-3xl">verified_user</span>
                                                </div>
                                                <h3 className={`text-3xl font-black tracking-tight uppercase italic ${isDark ? 'text-white' : 'text-slate-800'}`}>The Ground Protocol</h3>
                                            </div>
                                            <div className="space-y-6">
                                                {groundRules.map((rule, idx) => (
                                                    <div key={idx} className="flex gap-6 group">
                                                        <span className={`text-2xl font-black italic transition-colors ${isDark ? 'text-gray-700 group-hover:text-emerald-500' : 'text-emerald-100 group-hover:text-emerald-500'}`}>0{idx + 1}</span>
                                                        <span className={`text-lg font-black uppercase tracking-tight transition-colors ${isDark ? 'text-gray-300 group-hover:text-white' : 'text-slate-600 group-hover:text-slate-900'}`}>{rule}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="relative group/card scale-110">
                                            <div className="aspect-[4/5] rounded-[3rem] bg-slate-900 p-12 flex flex-col justify-between relative overflow-hidden transition-all duration-700 hover:scale-105 shadow-2xl">
                                                <div className="flex justify-between items-start">
                                                    <img src="/logo.png" className="w-12 brightness-200" alt="logo" />
                                                    <span className="text-[8px] font-black tracking-[0.6em] uppercase text-emerald-500/50 vertical-text rotate-180">Sattva Hub Certificate</span>
                                                </div>
                                                <div>
                                                    <p className="text-4xl font-black text-white leading-none tracking-tighter mb-6 italic uppercase">
                                                        LIGHTER. <br />
                                                        CALMER. <br />
                                                        <span className="text-emerald-500">REBORN.</span>
                                                    </p>
                                                    <p className="text-slate-500 uppercase font-bold text-[8px] tracking-[0.5em] flex items-center gap-3">
                                                        <span className="w-8 h-[1px] bg-slate-700" />
                                                        THE CIRCLE RITUAL
                                                    </p>
                                                </div>
                                                <div className="absolute top-0 right-[-20%] w-[100%] h-[100%] bg-emerald-500/10 blur-[100px] rounded-full" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer className={`py-24 px-6 border-t relative overflow-hidden ${isDark ? 'border-gray-800' : 'border-slate-200'}`}>
                            <div className="max-w-[90rem] mx-auto relative z-10">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-20">
                                    <div className="max-w-xl">
                                        <div className="flex items-center gap-4 mb-12">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center p-2 ${isDark ? 'bg-white/10' : 'glass-calm bg-white'}`}>
                                                <img src="/logo.png" className="w-full h-full object-contain" alt="logo" />
                                            </div>
                                            <div className={`text-2xl font-black tracking-tighter uppercase italic ${isDark ? 'text-white' : 'text-slate-800'}`}>Sattva <span className="text-emerald-500">Hub.</span></div>
                                        </div>
                                        <p className={`text-3xl leading-snug mb-16 font-medium tracking-tight ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                                            We are not just a club. We are a <br />
                                            <span className={isDark ? 'text-white italic' : 'text-slate-900 italic'}>manifesto for mental freedom.</span>
                                        </p>
                                        <div className="flex gap-12">
                                            <div>
                                                <h4 className={`text-[10px] font-black uppercase tracking-[0.4em] mb-4 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>Connect</h4>
                                                <a href="mailto:contact@smha.co.in" className={`text-lg font-black border-b pb-1 hover:text-emerald-500 transition-colors ${isDark ? 'text-gray-300 border-gray-700' : 'text-slate-700 border-slate-200'
                                                    }`}>contact@smha.co.in</a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-24">
                                        <div>
                                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8">Location</h4>
                                            <p className="text-sm font-black uppercase tracking-widest leading-loose text-slate-600">Karnataka, India</p>
                                        </div>
                                        <div>
                                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8">Explore</h4>
                                            <ul className="space-y-4 text-xs font-black uppercase tracking-widest text-slate-500">
                                                <li className="hover:text-emerald-600 cursor-pointer">Academy</li>
                                                <li className="hover:text-emerald-600 cursor-pointer">Support</li>
                                                <li className="hover:text-emerald-600 cursor-pointer">Privacy</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-40 pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-10">
                                    <div className="text-[80px] sm:text-[120px] font-black text-slate-900/5 leading-none select-none tracking-[-0.05em] uppercase hidden lg:block">
                                        SATTVA CIRCLE
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.6em]">
                                        © 2026 SATTVA EDUCATIONAL FOUNDATION.
                                    </p>
                                </div>
                            </div>
                        </footer>

                        {/* Navigation Pill Dock */}
                        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] scale-90 sm:scale-100">
                            <div className={`px-8 py-4 flex items-center gap-10 shadow-2xl border rounded-full ${isDark ? 'bg-slate-900/90 backdrop-blur-xl border-white/10' : 'glass-calm-pill border-white/60'
                                }`}>
                                {navPillItems.map((item, idx) => (
                                    <button
                                        key={idx}
                                        onClick={item.action}
                                        className={`flex flex-col items-center gap-1.5 transition-all hover:text-emerald-500 group ${isDark ? 'text-gray-500' : 'text-slate-400'
                                            }`}
                                    >
                                        <span className="material-icons text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                                        <span className="text-[9px] uppercase tracking-[0.3em] font-black leading-none">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="chat"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="fixed inset-0 z-[200] bg-calm-mesh"
                    >
                        <SattvaClubChat onBack={() => setView('home')} />
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
                
                body {
                    margin: 0;
                    padding: 0;
                    overflow-x: hidden;
                    background-color: #f8fafc;
                }

                * {
                    font-family: 'Outfit', sans-serif !important;
                    scroll-behavior: smooth;
                }

                .vertical-text {
                    writing-mode: vertical-rl;
                }

                ::-webkit-scrollbar {
                    width: 6px;
                }

                ::-webkit-scrollbar-track {
                    background: transparent;
                }

                ::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
};

export default SattvaClub;
