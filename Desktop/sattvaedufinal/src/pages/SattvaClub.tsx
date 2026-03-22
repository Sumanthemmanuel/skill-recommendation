import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getAuth } from 'firebase/auth';
import {
    clubStructure,
    activities,
    monthlyCalendar,
    growthRoadmap,
    sessionStructure,
    groundRules,
    nimhansIntegration
} from '../data/sattvaClubData';
import { db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { type RegistrationDraft } from '../lib/registrationService';
import SattvaClubChat from '../components/ui/SattvaClubChat';

// Reusable Spring Config for premium feel
const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };

const SattvaClub: React.FC = () => {
    const [view, setView] = useState<'home' | 'chat'>('home');
    const [membership, setMembership] = useState<RegistrationDraft | null>(null);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== 'undefined') {
            return (localStorage.getItem('sattva-club-theme') as 'dark' | 'light') === 'dark' || true;
        }
        return true;
    });

    // Theme effect
    useEffect(() => {
        localStorage.setItem('sattva-club-theme', isDark ? 'dark' : 'light');
    }, [isDark]);

    const toggleTheme = () => setIsDark(!isDark);

    // Scroll Animations
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.85]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

    useEffect(() => {
        const checkStatus = async () => {
            const auth = getAuth();
            const user = auth.currentUser;
            const lastRegId = localStorage.getItem('last_registration_id');

            if (lastRegId && db) {
                try {
                    const docRef = doc(db, 'club_registrations', lastRegId);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setMembership(docSnap.data() as RegistrationDraft);
                    }
                } catch (err) {
                    console.error("Error fetching membership status", err);
                }
            }
            setLoading(false);
        };
        checkStatus();
    }, []);

    // Floating particles configuration
    const particles = [
        { size: 6, top: '12%', left: '8%', delay: 0, dur: 9 },
        { size: 10, top: '25%', left: '85%', delay: 1.5, dur: 11 },
        { size: 4, top: '55%', left: '15%', delay: 3, dur: 8 },
        { size: 8, top: '70%', left: '78%', delay: 2, dur: 10 },
        { size: 5, top: '40%', left: '50%', delay: 4, dur: 12 },
        { size: 7, top: '88%', left: '30%', delay: 1, dur: 9 },
        { size: 3, top: '15%', left: '60%', delay: 5, dur: 13 },
        { size: 9, top: '65%', left: '45%', delay: 0.5, dur: 10 },
    ];

    if (loading) {
        return (
            <div className={`min-h-screen flex items-center justify-center transition-colors duration-700 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full scale-150 animate-pulse" />
                </div>
            </div>
        );
    }

    const isMember = membership?.status === 'approved';

    return (
        <div ref={containerRef} className={`min-h-screen transition-colors duration-1000 ${isDark ? 'bg-gray-950 text-white' : 'bg-slate-50 text-slate-900'} font-sans selection:bg-emerald-500/30 overflow-x-hidden`}>

            <AnimatePresence mode="wait">
                {view === 'home' ? (
                    <motion.div
                        key="home"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {/* Aurora Background System */}
                        <div className="sattva-aurora-bg">
                            <div className={`sattva-aurora-orb sattva-aurora-orb--1 ${isDark ? 'sattva-aurora-orb--dark' : ''}`} />
                            <div className={`sattva-aurora-orb sattva-aurora-orb--2 ${isDark ? 'sattva-aurora-orb--dark' : ''}`} />
                            <div className={`sattva-aurora-orb sattva-aurora-orb--3 ${isDark ? 'sattva-aurora-orb--dark' : ''}`} />
                            <div className={`sattva-aurora-orb sattva-aurora-orb--4 ${isDark ? 'sattva-aurora-orb--dark' : ''}`} />
                        </div>

                        {/* TopAppBar */}
                        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 flex justify-between items-center px-6 py-4 max-w-full mx-auto shadow-none ${isDark ? 'bg-[#32332e]/80' : 'bg-[#fcf9f5]/80'} backdrop-blur-xl border-b border-white/5`}>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-emerald-600 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                                </div>
                                <span className={`font-headline font-extrabold tracking-tighter text-2xl ${isDark ? 'text-[#4FA8B0]' : 'text-[#0b6971]'}`}>Sattva</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={toggleTheme}
                                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors active:scale-95 duration-200 ${isDark ? 'hover:bg-[#444540] text-amber-400' : 'hover:bg-[#f6f3ee] text-[#0b6971]'}`}
                                >
                                    <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
                                </button>
                                <button className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors active:scale-95 duration-200 ${isDark ? 'hover:bg-[#444540] text-[#4FA8B0]' : 'hover:bg-[#f6f3ee] text-[#0b6971]'}`}>
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                            </div>
                        </nav>

                        <main className="pt-20 pb-28">
                            {/* Hero Section */}
                            <section className="px-6 pt-8 pb-16 flex flex-col items-center text-center relative overflow-hidden">
                                <motion.div
                                    style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
                                    className="relative w-full aspect-square max-w-[300px] mb-12 flex items-center justify-center"
                                >
                                    <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
                                    {/* Stylized Lotus / Community Visual */}
                                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                                        <svg className={`w-full h-full ${isDark ? 'text-emerald-400' : 'text-emerald-600'} fill-current opacity-90`} viewBox="0 0 200 200">
                                            <path d="M100 20C100 20 80 70 80 100C80 130 100 180 100 180C100 180 120 130 120 100C120 70 100 20 100 20Z"></path>
                                            <path d="M100 40C100 40 140 80 140 110C140 140 110 170 110 170" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                            <path d="M100 40C100 40 60 80 60 110C60 140 90 170 90 170" fill="none" stroke="currentColor" strokeWidth="2"></path>
                                            <circle className="opacity-20" cx="100" cy="100" r="30"></circle>
                                        </svg>
                                    </div>
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className={`font-headline font-extrabold text-4xl sm:text-6xl leading-[1.1] tracking-tight mb-6 px-2 ${isDark ? 'text-white' : 'text-slate-900'}`}
                                >
                                    Empowering Student <br />
                                    <span className="sattva-shimmer-text">Mental Wellness</span>
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className={`font-body text-lg sm:text-xl leading-relaxed mb-10 max-w-sm sm:max-w-xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
                                >
                                    Founded on the principles of NIMHANS and Pure Logic to provide a supportive community for students.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-md justify-center"
                                >
                                    <Link
                                        to={isMember ? "#chat" : "/register-hub"}
                                        onClick={(e) => { if (isMember) { e.preventDefault(); setView('chat'); } }}
                                        className="soul-gradient text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-emerald-900/20 active:scale-[0.98] transition-all text-center"
                                    >
                                        {isMember ? 'Enter Portal' : 'Join Now'}
                                    </Link>
                                    <button className={`font-semibold py-4 px-8 rounded-full active:scale-[0.98] transition-all border ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-100 border-slate-200 text-slate-900 hover:bg-slate-200'}`}>
                                        Learn More
                                    </button>
                                </motion.div>
                            </section>

                        {/* About Section */}
                        <section className={`px-6 py-16 ${isDark ? 'bg-[#1a1b18]' : 'bg-slate-100/50'} relative overflow-hidden`}>
                            <div className="max-w-md mx-auto relative z-10">
                                <span className="text-emerald-500 font-bold tracking-widest text-xs uppercase mb-4 block">Our Mission</span>
                                <h2 className={`font-headline text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-on-surface'} leading-tight`}>Bridging the Gap</h2>
                                <p className={`font-body leading-relaxed mb-12 ${isDark ? 'text-slate-400' : 'text-on-surface-variant'}`}>
                                    Sattva aims to bridge the gap in student mental health support through peer-led initiatives and research-backed frameworks.
                                </p>
                                <div className="space-y-8">
                                    <div className="flex gap-5 items-start">
                                        <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-emerald-500 ${isDark ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
                                            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>science</span>
                                        </div>
                                        <div>
                                            <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : ''}`}>Science-Backed</h3>
                                            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-on-surface-variant'}`}>Built on clinical principles of NIMHANS & Pure Logic for structural integrity.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-5 items-start">
                                        <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-emerald-500 ${isDark ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
                                            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>groups_3</span>
                                        </div>
                                        <div>
                                            <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : ''}`}>Community-Led</h3>
                                            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-on-surface-variant'}`}>Peer support designed by students, for students, fostering a safe digital sanctuary.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute -right-20 top-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
                        </section>

                        {/* Roles Section */}
                        <section className="px-6 py-16">
                            <h2 className={`font-headline text-3xl font-bold mb-8 text-center ${isDark ? 'text-white' : 'text-on-surface'}`}>Core Roles</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                                {[
                                    { icon: 'star', title: 'Club Lead', desc: 'Strategic vision and leadership.' },
                                    { icon: 'self_care', title: 'Facilitator', desc: 'Guiding peer support sessions.' },
                                    { icon: 'palette', title: 'Creative Head', desc: 'Visual storytelling & awareness.' },
                                    { icon: 'hub', title: 'Outreach', desc: 'Expanding the network.' },
                                    { icon: 'school', title: 'Faculty Mentor', desc: 'Professional guidance.' },
                                    { icon: 'favorite', title: 'Members', desc: 'The heart of our community.' }
                                ].map((role, i) => (
                                    <motion.div
                                        key={role.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className={`p-5 rounded-xl ghost-border flex flex-col items-start gap-4 shadow-sm group hover:scale-[1.02] transition-all ${isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-white'}`}
                                    >
                                        <span className={`material-symbols-outlined text-emerald-500 group-hover:scale-110 transition-transform ${isDark ? 'text-emerald-400' : ''}`}>{role.icon}</span>
                                        <div>
                                            <h4 className={`font-bold text-sm mb-1 ${isDark ? 'text-white' : ''}`}>{role.title}</h4>
                                            <p className={`text-[11px] leading-tight ${isDark ? 'text-slate-400' : 'text-on-surface-variant'}`}>{role.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* Execution Pipeline */}
                        <section className={`px-6 py-16 ${isDark ? 'bg-[#1a1b18]' : 'bg-slate-100/30'}`}>
                            <h2 className={`font-headline text-3xl font-bold mb-10 ${isDark ? 'text-white' : 'text-on-surface'}`}>Execution Pipeline</h2>
                            <div className="relative space-y-8 pl-8">
                                <div className={`absolute left-[15px] top-2 bottom-2 w-0.5 ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}></div>
                                
                                {[
                                    { year: '2026', title: 'Foundation', desc: 'Establishing the pilot program with core campus initiatives.', status: 'active' },
                                    { year: '', title: 'Expansion', desc: 'Spreading the Sattva framework to neighboring campuses and communities.', status: 'upcoming' },
                                    { year: '', title: 'National Reach', desc: 'Creating a nationwide network of peer-led wellness hubs.', status: 'future' }
                                ].map((step, i) => (
                                    <motion.div
                                        key={step.title}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.2 }}
                                        className="relative"
                                    >
                                        <div className={`absolute -left-[25px] top-1 w-4 h-4 rounded-full border-4 ${step.status === 'active' ? 'bg-emerald-500 border-white shadow-lg' : 'bg-slate-300 border-slate-100'} ${isDark && step.status !== 'active' ? 'bg-slate-700 border-slate-800' : ''}`}></div>
                                        <div className={`p-6 rounded-xl shadow-sm transition-all ${isDark ? 'bg-white/5 border border-white/5' : 'bg-white border border-slate-100'} ${step.status === 'future' ? 'opacity-60' : step.status === 'upcoming' ? 'opacity-80' : ''}`}>
                                            {step.year && <span className="text-emerald-500 font-bold text-xs">{step.year}</span>}
                                            <h4 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : ''}`}>{step.title}</h4>
                                            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-on-surface-variant'}`}>{step.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* Final CTA */}
                        <section className="mx-6 my-16 relative">
                            <div className="bg-emerald-900 rounded-[2rem] p-10 text-center overflow-hidden relative shadow-2xl">
                                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                                <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-emerald-400/10 rounded-full blur-2xl"></div>
                                
                                <h2 className="font-headline text-2xl font-bold mb-4 text-white relative z-10">Ready to make a difference?</h2>
                                <p className="text-emerald-100/80 text-sm mb-8 relative z-10 max-w-xs mx-auto">Join the movement and start your local wellness chapter today.</p>
                                
                                <div className="flex flex-col gap-3 relative z-10 max-w-xs mx-auto">
                                    <Link to="/register-hub" className="bg-white text-emerald-900 py-4 rounded-full font-bold shadow-lg active:scale-95 transition-transform">Start a Club</Link>
                                    <button className="bg-white/10 text-white py-4 rounded-full font-bold border border-white/10 active:scale-95 transition-transform backdrop-blur-sm">Register Now</button>
                                </div>
                            </div>
                        </section>

                        {/* Reflection Module */}
                        <section className="px-6 pb-16">
                            <div className={`p-8 rounded-xl relative overflow-hidden ${isDark ? 'bg-white/5 border border-white/10' : 'bg-emerald-50 border border-emerald-100/50'}`}>
                                <h3 className={`font-headline text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-emerald-900'}`}>
                                    <span className="material-symbols-outlined text-emerald-500">edit_note</span>
                                    Your Space
                                </h3>
                                <textarea 
                                    className={`w-full border-none rounded-lg p-4 font-body placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500/20 min-h-[120px] transition-all ${isDark ? 'bg-white/5 text-white' : 'bg-white/80 text-slate-900'}`}
                                    placeholder="Write down a thought or reflection..."
                                ></textarea>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer className={`w-full py-12 px-8 flex flex-col items-center text-center space-y-6 pb-32 ${isDark ? 'bg-[#1a1b18]' : 'bg-slate-100/50'}`}>
                            <div className="font-headline font-black text-emerald-600 text-2xl tracking-tighter italic">Sattva</div>
                            <p className="font-body text-sm leading-relaxed text-slate-400 max-w-xs">
                                © 2026 Sattva Mental Wellness. <br />Inspired by NIMHANS & Pure Logic.
                            </p>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                                {['Privacy Policy', 'Terms of Service', 'Contact Us', 'Resources'].map(link => (
                                    <a key={link} className="text-slate-500 text-sm hover:text-emerald-500 transition-colors" href="#">{link}</a>
                                ))}
                            </div>
                            <div className="flex gap-6 pt-4">
                                {['share', 'diversity_3', 'alternate_email'].map(icon => (
                                    <span key={icon} className="material-symbols-outlined text-emerald-600/60 text-xl cursor-pointer hover:text-emerald-500 transition-colors">{icon}</span>
                                ))}
                            </div>
                        </footer>
                    </main>

                    {/* BottomNavBar */}
                    <nav className={`fixed bottom-0 left-0 w-full z-50 backdrop-blur-md flex justify-around items-center px-4 pb-8 pt-4 rounded-t-[2.5rem] shadow-[0_-8px_32px_rgba(0,0,0,0.1)] border-t ${isDark ? 'bg-[#32332e]/90 border-white/5' : 'bg-white/90 border-slate-100'}`}>
                        <button 
                            onClick={() => setView('home')}
                            className={`flex flex-col items-center justify-center transition-all ${view === 'home' ? 'text-emerald-500 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: view === 'home' ? "'FILL' 1" : "'FILL' 0" }}>home</span>
                            <span className="font-body text-[10px] font-bold mt-1">Home</span>
                        </button>
                        <a href="#" className="flex flex-col items-center justify-center text-slate-400 hover:text-slate-600 transition-all">
                            <span className="material-symbols-outlined">info</span>
                            <span className="font-body text-[10px] font-bold mt-1">About</span>
                        </a>
                        <button 
                            onClick={() => setView('chat')}
                            className={`flex flex-col items-center justify-center transition-all ${view === 'chat' ? 'text-emerald-500 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: view === 'chat' ? "'FILL' 1" : "'FILL' 0" }}>forum</span>
                            <span className="font-body text-[10px] font-bold mt-1">Vent</span>
                        </button>
                        <Link to="/register-hub" className="flex flex-col items-center justify-center text-slate-400 hover:text-slate-600 transition-all">
                            <span className="material-symbols-outlined">add_circle</span>
                            <span className="font-body text-[10px] font-bold mt-1">Join</span>
                        </Link>
                    </nav>

                    {/* Floating Action Button */}
                    <button 
                        onClick={() => setView('chat')}
                        className="fixed right-6 bottom-28 w-14 h-14 soul-gradient text-white rounded-full flex items-center justify-center shadow-2xl z-40 active:scale-90 transition-transform hover:rotate-12"
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
                    </button>
                </motion.div>
                ) : (
                    <motion.div
                        key="chat"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="fixed inset-0 z-[200] bg-gray-950"
                    >
                        <SattvaClubChat onBack={() => setView('home')} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SattvaClub;
