import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    isOrganizerAuthenticated,
    getOrganizerSession,
    organizerLogout,
    type OrganizerSession,
} from '../lib/organizerAuthService';

const QUICK_LINKS = [
    {
        icon: 'assignment',
        label: 'Team Assessment',
        description: 'Take your competency test',
        href: '/team-login',
        color: 'from-sky-500 to-blue-600',
        border: 'border-sky-500/20 hover:border-sky-500/40',
        bg: 'hover:bg-sky-500/10',
    },
    {
        icon: 'workspace_premium',
        label: 'My Certificate',
        description: 'View co-founder certificates',
        href: '/cofounder-certificates',
        color: 'from-amber-500 to-orange-500',
        border: 'border-amber-500/20 hover:border-amber-500/40',
        bg: 'hover:bg-amber-500/10',
    },
    {
        icon: 'description',
        label: 'Documents',
        description: 'Generate official documents',
        href: '/document-generator',
        color: 'from-violet-500 to-purple-600',
        border: 'border-violet-500/20 hover:border-violet-500/40',
        bg: 'hover:bg-violet-500/10',
    },
    {
        icon: 'groups',
        label: 'Meet the Team',
        description: 'View all team members',
        href: '/about',
        color: 'from-emerald-500 to-teal-600',
        border: 'border-emerald-500/20 hover:border-emerald-500/40',
        bg: 'hover:bg-emerald-500/10',
    },
    {
        icon: 'home',
        label: 'Main Website',
        description: 'Go to Sattva homepage',
        href: '/',
        color: 'from-teal-500 to-cyan-600',
        border: 'border-teal-500/20 hover:border-teal-500/40',
        bg: 'hover:bg-teal-500/10',
    },
    {
        icon: 'contact_mail',
        label: 'Contact',
        description: 'Reach out to the team',
        href: '/contact',
        color: 'from-rose-500 to-pink-600',
        border: 'border-rose-500/20 hover:border-rose-500/40',
        bg: 'hover:bg-rose-500/10',
    },
];

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.38 } },
};

export default function OrganizerDashboard() {
    const navigate = useNavigate();
    const [session, setSession] = useState<OrganizerSession | null>(null);

    useEffect(() => {
        if (!isOrganizerAuthenticated()) {
            navigate('/organizer-login', { replace: true });
            return;
        }
        setSession(getOrganizerSession());
    }, [navigate]);

    const handleLogout = () => {
        organizerLogout();
        navigate('/organizer-login', { replace: true });
    };

    if (!session) return null;

    const initial = session.name.charAt(0).toUpperCase();
    const loginDate = new Date(session.loginTime).toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#050f0a] via-[#081a10] to-[#060d0a] text-white">
            {/* Ambient glow */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-emerald-500/[0.04] rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-teal-400/[0.04] rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <header className="relative z-10 bg-[#0a1a14]/70 backdrop-blur-xl border-b border-white/[0.06] sticky top-0">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="text-xl">{session.emoji}</div>
                        <div>
                            <p className="text-[10px] text-emerald-400/50 uppercase tracking-[0.3em] font-semibold">Sattva Student-Led Movement</p>
                            <h1 className="text-[15px] font-bold text-white leading-tight">Organizer Dashboard</h1>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white/[0.04] border border-white/[0.07] rounded-lg text-gray-400 hover:text-red-400 hover:border-red-500/20 hover:bg-red-500/[0.04] transition-all text-[13px]"
                    >
                        <span className="material-icons text-[16px]">logout</span>
                        Logout
                    </button>
                </div>
            </header>

            <main className="relative z-10 max-w-5xl mx-auto px-6 py-10">
                {/* Profile Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 bg-[#0a1a14]/80 backdrop-blur-xl rounded-2xl border border-white/[0.07] p-8 relative overflow-hidden"
                >
                    <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${session.color}`} />
                    <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${session.color} opacity-[0.04] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2`} />

                    <div className="flex items-start gap-6 relative">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 0.2, stiffness: 130 }}
                            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${session.color} flex items-center justify-center text-3xl font-bold text-white shadow-xl flex-shrink-0`}
                        >
                            {initial}
                        </motion.div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-2xl">{session.emoji}</span>
                                <span className="text-[10px] text-emerald-400/60 uppercase tracking-[0.3em] font-semibold">
                                    {session.orderNumber}
                                </span>
                            </div>
                            <h2 className="text-[28px] font-bold text-white leading-tight mb-1">{session.name}</h2>
                            <p className={`text-[14px] font-semibold bg-gradient-to-r ${session.color} bg-clip-text text-transparent mb-1`}>
                                {session.role}
                            </p>
                            <p className="text-gray-500 text-[13px]">{session.department}</p>
                        </div>

                        <div className="hidden sm:flex flex-col items-end gap-2">
                            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[11px] font-semibold">
                                Active Member
                            </span>
                            <span className="text-gray-600 text-[11px]">Since Jan 15, 2024</span>
                        </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Email', value: session.email },
                            { label: 'Status', value: 'Active' },
                            { label: 'Department', value: session.department },
                            { label: 'Session Started', value: loginDate },
                        ].map((item) => (
                            <div key={item.label}>
                                <p className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold mb-1">{item.label}</p>
                                <p className="text-[13px] text-gray-300 font-medium truncate">{item.value}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Section Label */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-[12px] text-gray-500 uppercase tracking-[0.25em] font-semibold mb-5"
                >
                    Quick Access
                </motion.p>

                {/* Quick Links Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10"
                >
                    {QUICK_LINKS.map((link) => (
                        <motion.div key={link.href} variants={itemVariants}>
                            <Link
                                to={link.href}
                                className={`group flex items-center gap-4 p-5 rounded-xl border bg-[#0a1a14]/60 backdrop-blur-sm transition-all duration-200 ${link.border} ${link.bg}`}
                            >
                                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform`}>
                                    <span className="material-icons text-white text-[20px]">{link.icon}</span>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[14px] font-semibold text-white truncate">{link.label}</p>
                                    <p className="text-[12px] text-gray-500 truncate">{link.description}</p>
                                </div>
                                <span className="material-icons text-gray-600 group-hover:text-gray-400 ml-auto text-[18px] transition-colors flex-shrink-0">
                                    arrow_forward_ios
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Mission Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-r from-emerald-950/60 to-teal-950/60 border border-emerald-500/15 rounded-2xl p-6 flex items-center gap-5"
                >
                    <div className="text-4xl">💚</div>
                    <div>
                        <h4 className="font-semibold text-emerald-300 mb-1 text-[15px]">
                            Thank you for being part of Sattva
                        </h4>
                        <p className="text-gray-500 text-[13px]">
                            Your work in the <span className="text-emerald-400/80">{session.department}</span> department helps us support student mental wellness across India.
                        </p>
                    </div>
                </motion.div>
            </main>

            <footer className="relative z-10 text-center py-6 text-gray-700 text-[11px] border-t border-white/[0.04]">
                © 2026 Sattva Student-Led Movement · All Rights Reserved
            </footer>
        </div>
    );
}
