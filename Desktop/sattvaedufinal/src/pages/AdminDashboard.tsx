/**
 * Admin Dashboard
 * 
 * Main admin panel showing system stats, quick actions, and recent activity.
 * Accessible only to SUPER_ADMIN and ADMIN roles.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getUserStats, type UserStats } from '../lib/clubUserService';
import { ROLE_META, STATUS_META, ROLES, type Role, type UserStatus } from '../lib/rbac';

const glassCard: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '1.25rem',
};

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const [stats, setStats] = useState<UserStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getUserStats()
            .then(setStats)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const quickLinks = [
        {
            icon: '📋',
            label: 'Approval Panel',
            desc: 'Review & approve pending users',
            href: '/admin/approvals',
            color: 'from-amber-500 to-orange-600',
            count: stats?.byStatus.PENDING || 0,
        },
        {
            icon: '👥',
            label: 'Role Manager',
            desc: 'Manage user roles',
            href: '/admin/roles',
            color: 'from-violet-500 to-purple-600',
            count: stats?.total || 0,
        },
        {
            icon: '📊',
            label: 'Assessment Dashboard',
            desc: 'View assessment analytics',
            href: '/assessment-dashboard',
            color: 'from-teal-500 to-cyan-600',
        },
        {
            icon: '🏠',
            label: 'Main Website',
            desc: 'Go to public homepage',
            href: '/',
            color: 'from-blue-500 to-indigo-600',
        },
    ];

    return (
        <div className="min-h-screen text-white"
            style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0d0d1a 100%)' }}>
            {/* Ambient background orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute w-[600px] h-[600px] rounded-full opacity-[0.03]"
                    style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', top: '-10%', right: '-10%' }} />
                <div className="absolute w-[500px] h-[500px] rounded-full opacity-[0.03]"
                    style={{ background: 'radial-gradient(circle, #06b6d4, transparent)', bottom: '-10%', left: '-10%' }} />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10"
                >
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold">
                            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                                Admin Dashboard
                            </span>
                        </h1>
                        <p className="text-white/50 mt-1">
                            Welcome back, {user?.name || 'Admin'} · {user?.role ? ROLE_META[user.role]?.emoji : '🛡️'} {user?.role ? ROLE_META[user.role]?.label : 'Admin'}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/profile">
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                className="px-4 py-2.5 rounded-xl text-sm text-white/70 hover:text-white transition-all"
                                style={{ ...glassCard }}
                            >
                                👤 Profile
                            </motion.button>
                        </Link>
                        <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => logout()}
                            className="px-4 py-2.5 rounded-xl text-sm text-red-400/80 hover:text-red-300 transition-all"
                            style={{ ...glassCard }}
                        >
                            ↗ Logout
                        </motion.button>
                    </div>
                </motion.div>

                {/* Stats Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
                >
                    {[
                        { label: 'Total Users', value: stats?.total || 0, icon: '👥', gradient: 'from-blue-500 to-indigo-500' },
                        { label: 'Pending', value: stats?.byStatus.PENDING || 0, icon: '⏳', gradient: 'from-amber-500 to-orange-500' },
                        { label: 'Active', value: stats?.byStatus.ACTIVE || 0, icon: '✅', gradient: 'from-emerald-500 to-green-500' },
                        { label: 'Rejected', value: stats?.byStatus.REJECTED || 0, icon: '❌', gradient: 'from-red-500 to-rose-500' },
                    ].map((stat) => (
                        <motion.div
                            key={stat.label}
                            variants={itemVariants}
                            className="relative p-5 overflow-hidden"
                            style={glassCard}
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${stat.gradient}`} />
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-2xl">{stat.icon}</span>
                                <span className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</span>
                            </div>
                            <p className="text-3xl font-bold text-white">
                                {loading ? (
                                    <span className="inline-block w-10 h-8 rounded bg-white/5 animate-pulse" />
                                ) : (
                                    stat.value
                                )}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="mb-10"
                >
                    <h2 className="text-lg font-semibold text-white/70 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {quickLinks.map((link) => (
                            <motion.div key={link.label} variants={itemVariants}>
                                <Link to={link.href}>
                                    <motion.div
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="relative p-5 h-full cursor-pointer group"
                                        style={glassCard}
                                    >
                                        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-t-xl`} />
                                        <div className="flex items-start justify-between mb-3">
                                            <span className="text-2xl">{link.icon}</span>
                                            {link.count !== undefined && link.count > 0 && (
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r ${link.color} text-white`}>
                                                    {link.count}
                                                </span>
                                            )}
                                        </div>
                                        <p className="font-semibold text-white group-hover:text-white/90">{link.label}</p>
                                        <p className="text-sm text-white/40 group-hover:text-white/50 mt-1">{link.desc}</p>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Role Distribution */}
                {stats && !loading && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="p-6"
                        style={glassCard}
                    >
                        <h2 className="text-lg font-semibold text-white/70 mb-5">Role Distribution</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {(Object.keys(ROLES) as Role[]).map((role) => {
                                const meta = ROLE_META[role];
                                const count = stats.byRole[role] || 0;
                                return (
                                    <div
                                        key={role}
                                        className="flex items-center gap-3 p-3 rounded-xl"
                                        style={{ background: 'rgba(255,255,255,0.03)' }}
                                    >
                                        <span className="text-xl">{meta.emoji}</span>
                                        <div>
                                            <p className="text-sm font-medium text-white/80">{meta.label}</p>
                                            <p className="text-lg font-bold text-white">{count}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {/* Status Legend */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 flex items-center justify-center gap-6 text-xs text-white/40"
                >
                    {(Object.keys(STATUS_META) as UserStatus[]).map((status) => {
                        const meta = STATUS_META[status];
                        return (
                            <span key={status} className="flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full ${meta.bgColor}`} />
                                {meta.label}
                            </span>
                        );
                    })}
                </motion.div>
            </div>
        </div>
    );
}
