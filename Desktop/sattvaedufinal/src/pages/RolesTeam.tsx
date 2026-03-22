/**
 * Roles & Team Structure
 * 
 * Public page displaying the organizational structure, role hierarchy,
 * and current team members. Visual org-chart style layout.
 */

import { motion } from 'framer-motion';
import { ROLES, ROLE_META, type Role } from '../lib/rbac';

const glassCard: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '1.25rem',
};

// Team members data
const TEAM_MEMBERS = [
    {
        name: 'Sumanth Emmanuel',
        role: ROLES.SUPER_ADMIN as Role,
        title: 'Founder & Team Lead',
        department: 'Executive Leadership',
        photo: '👑',
    },
    {
        name: 'Doddanarasa Gowda H B',
        role: ROLES.OUTREACH as Role,
        title: 'Outreach Coordinator',
        department: 'Outreach & Communications',
        photo: '📢',
    },
    {
        name: 'Sumant Nilavani',
        role: ROLES.ADMIN as Role,
        title: 'Co-founder & Research Head',
        department: 'Research & Development',
        photo: '🔬',
    },
    {
        name: 'Sunil',
        role: ROLES.ADMIN as Role,
        title: 'Legal & Compliance Head',
        department: 'Legal Affairs',
        photo: '⚖️',
    },
    {
        name: 'Rajkumar',
        role: ROLES.CREATIVE_HEAD as Role,
        title: 'Cultural and Outreach Head',
        department: 'Cultural Affairs & Outreach',
        photo: '🎨',
    },
];

// Role hierarchy levels for the org chart
const ROLE_HIERARCHY = [
    { level: 1, roles: [ROLES.SUPER_ADMIN] as Role[] },
    { level: 2, roles: [ROLES.ADMIN] as Role[] },
    { level: 3, roles: [ROLES.CLUB_LEAD, ROLES.FACILITATOR, ROLES.CREATIVE_HEAD, ROLES.OUTREACH] as Role[] },
    { level: 4, roles: [ROLES.FACULTY] as Role[] },
    { level: 5, roles: [ROLES.MEMBER] as Role[] },
];

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function RolesTeam() {
    return (
        <div className="min-h-screen text-white py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Roles & Team
                        </span>
                    </h1>
                    <p className="text-lg text-white/50 max-w-2xl mx-auto">
                        Our organizational structure is designed for maximum impact — every role plays a critical part in advancing mental health education.
                    </p>
                </motion.div>

                {/* Role Hierarchy */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="mb-20"
                >
                    <h2 className="text-2xl font-bold text-white/80 text-center mb-10">Organizational Hierarchy</h2>
                    <div className="space-y-4">
                        {ROLE_HIERARCHY.map((tier) => (
                            <motion.div
                                key={tier.level}
                                variants={itemVariants}
                                className="flex flex-col items-center"
                            >
                                <div className={`flex flex-wrap justify-center gap-3 ${
                                    tier.level === 1 ? 'max-w-xs' :
                                    tier.level === 2 ? 'max-w-sm' :
                                    tier.level === 3 ? 'max-w-3xl' :
                                    'max-w-xl'
                                }`}>
                                    {tier.roles.map(role => {
                                        const meta = ROLE_META[role];
                                        return (
                                            <motion.div
                                                key={role}
                                                whileHover={{ scale: 1.04, y: -4 }}
                                                className={`p-4 sm:p-5 flex-1 min-w-[160px] max-w-[220px] text-center`}
                                                style={{
                                                    ...glassCard,
                                                    ...(tier.level === 1 ? {
                                                        background: 'rgba(139, 92, 246, 0.08)',
                                                        border: '1px solid rgba(139, 92, 246, 0.2)',
                                                    } : {}),
                                                }}
                                            >
                                                <div className="text-3xl mb-2">{meta.emoji}</div>
                                                <p className="font-semibold text-white text-sm">{meta.label}</p>
                                                <p className="text-xs text-white/40 mt-1 leading-relaxed">{meta.description}</p>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                                {tier.level < ROLE_HIERARCHY.length && (
                                    <div className="w-px h-6 bg-gradient-to-b from-white/10 to-transparent my-1" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Team Members */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                >
                    <h2 className="text-2xl font-bold text-white/80 text-center mb-10">Our Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {TEAM_MEMBERS.map((member) => {
                            const meta = ROLE_META[member.role];
                            return (
                                <motion.div
                                    key={member.name}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    className="p-6 relative overflow-hidden"
                                    style={glassCard}
                                >
                                    {/* Top gradient accent */}
                                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${meta.color}`} />

                                    <div className="flex items-start gap-4">
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                                            style={{ background: 'rgba(255,255,255,0.06)' }}>
                                            {member.photo}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white">{member.name}</h3>
                                            <p className="text-sm text-white/60 mt-0.5">{member.title}</p>
                                            <p className="text-xs text-white/30 mt-1">{member.department}</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center gap-2">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium bg-gradient-to-r ${meta.color} text-white`}>
                                            {meta.emoji} {meta.label}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Join CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center p-10 rounded-2xl"
                    style={{
                        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08), rgba(6, 182, 212, 0.06))',
                        border: '1px solid rgba(139, 92, 246, 0.15)',
                    }}
                >
                    <h3 className="text-2xl font-bold text-white mb-3">Want to Join Our Team?</h3>
                    <p className="text-white/50 max-w-md mx-auto mb-6">
                        Register as a member and grow within our organization. Every journey starts with a single step.
                    </p>
                    <motion.a
                        href="/login"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-block px-8 py-3 rounded-xl font-medium text-white"
                        style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}
                    >
                        Register Now →
                    </motion.a>
                </motion.div>
            </div>
        </div>
    );
}
