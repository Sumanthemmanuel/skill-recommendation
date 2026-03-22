/**
 * Role Manager
 * 
 * Allows SUPER_ADMIN to view and change user roles.
 * Shows all active users with their current roles and allows reassignment.
 */

import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
    subscribeToAllUsers,
    updateUserRole,
    type ClubUser,
} from '../lib/clubUserService';
import {
    ROLES,
    ROLE_META,
    STATUS_META,
    type Role,
    getAssignableRoles,
} from '../lib/rbac';

const glassCard: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '1.25rem',
};

export default function RoleManager() {
    const { user } = useAuth();
    const [users, setUsers] = useState<ClubUser[]>([]);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState<Role | 'ALL'>('ALL');
    const [editingUser, setEditingUser] = useState<{ id: string; name: string; currentRole: Role } | null>(null);
    const [newRole, setNewRole] = useState<Role>(ROLES.MEMBER);
    const [loading, setLoading] = useState<string | null>(null);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    useEffect(() => {
        const unsub = subscribeToAllUsers(setUsers);
        return () => unsub();
    }, []);

    useEffect(() => {
        if (toast) {
            const t = setTimeout(() => setToast(null), 3500);
            return () => clearTimeout(t);
        }
    }, [toast]);

    const assignableRoles = user?.role ? getAssignableRoles(user.role) : [];

    const filteredUsers = users.filter(u => {
        if (u.status !== 'ACTIVE') return false;
        const matchesSearch = !search ||
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const handleChangeRole = useCallback(async () => {
        if (!user?.id || !editingUser) return;
        setLoading(editingUser.id);
        try {
            await updateUserRole(editingUser.id, newRole, user.id);
            setToast({ message: `${editingUser.name} is now ${ROLE_META[newRole].label}`, type: 'success' });
        } catch (err) {
            setToast({ message: 'Failed to change role', type: 'error' });
            console.error(err);
        } finally {
            setLoading(null);
            setEditingUser(null);
        }
    }, [editingUser, newRole, user?.id]);

    const formatDate = (ts: { toDate?: () => Date } | null) => {
        if (!ts || !ts.toDate) return '—';
        return ts.toDate().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <div className="min-h-screen text-white"
            style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0d0d1a 100%)' }}>
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute w-[500px] h-[500px] rounded-full opacity-[0.03]"
                    style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', top: '-5%', left: '-5%' }} />
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link to="/admin" className="text-white/40 hover:text-white/60 text-sm mb-2 inline-flex items-center gap-1 transition-colors">
                        ← Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-bold">
                        <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                            Role Manager
                        </span>
                    </h1>
                    <p className="text-white/50 mt-1">{filteredUsers.length} active users</p>
                </motion.div>

                {/* Role summary cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                    {(Object.keys(ROLES) as Role[]).map(role => {
                        const meta = ROLE_META[role];
                        const count = users.filter(u => u.role === role && u.status === 'ACTIVE').length;
                        return (
                            <motion.button
                                key={role}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setRoleFilter(roleFilter === role ? 'ALL' : role)}
                                className={`p-3 rounded-xl text-left transition-all ${roleFilter === role ? 'ring-1 ring-violet-500/50' : ''}`}
                                style={{ background: roleFilter === role ? 'rgba(139,92,246,0.1)' : 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm">{meta.emoji}</span>
                                    <span className="text-[11px] text-white/40 truncate">{meta.label}</span>
                                </div>
                                <span className="text-xl font-bold text-white">{count}</span>
                            </motion.button>
                        );
                    })}
                </div>

                {/* Search */}
                <div className="mb-6">
                    <div className="relative max-w-md">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">🔍</span>
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                        />
                    </div>
                </div>

                {/* Users list */}
                <div className="space-y-2">
                    {filteredUsers.length === 0 ? (
                        <div className="text-center py-16" style={glassCard}>
                            <p className="text-4xl mb-3">🔍</p>
                            <p className="text-white/50">No users match your criteria</p>
                        </div>
                    ) : (
                        filteredUsers.map((u, i) => {
                            const roleMeta = ROLE_META[u.role];
                            return (
                                <motion.div
                                    key={u.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.02 } }}
                                    className="flex flex-col sm:flex-row sm:items-center gap-3 p-4"
                                    style={glassCard}
                                >
                                    {/* Avatar */}
                                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-bold"
                                        style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>
                                        {u.name.charAt(0).toUpperCase()}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-white text-sm truncate">{u.name}</p>
                                        <p className="text-xs text-white/35 truncate">{u.email}</p>
                                    </div>

                                    {/* Current Role Badge */}
                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${roleMeta.color} text-white`}>
                                        <span>{roleMeta.emoji}</span>
                                        <span>{roleMeta.label}</span>
                                    </div>

                                    {/* Change Role Button */}
                                    {u.id !== user?.id && assignableRoles.length > 0 && (
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => { setEditingUser({ id: u.id, name: u.name, currentRole: u.role }); setNewRole(u.role); }}
                                            className="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white transition-colors shrink-0"
                                            style={{ background: 'rgba(255,255,255,0.06)' }}
                                        >
                                            ✏️ Change Role
                                        </motion.button>
                                    )}
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Change Role Modal */}
            <AnimatePresence>
                {editingUser && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setEditingUser(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-md p-6"
                            style={glassCard}
                        >
                            <h3 className="text-lg font-semibold text-white mb-1">Change Role</h3>
                            <p className="text-sm text-white/50 mb-5">
                                Assign a new role to <strong className="text-white/80">{editingUser.name}</strong>
                            </p>
                            <p className="text-xs text-white/40 mb-2">
                                Current: {ROLE_META[editingUser.currentRole].emoji} {ROLE_META[editingUser.currentRole].label}
                            </p>

                            {/* Role Grid */}
                            <div className="grid grid-cols-2 gap-2 mb-6">
                                {assignableRoles.map(role => {
                                    const meta = ROLE_META[role];
                                    const isSelected = newRole === role;
                                    return (
                                        <button
                                            key={role}
                                            onClick={() => setNewRole(role)}
                                            className={`p-3 rounded-xl text-left text-sm transition-all ${
                                                isSelected ? 'ring-2 ring-violet-500' : ''
                                            }`}
                                            style={{
                                                background: isSelected ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.04)',
                                                border: '1px solid rgba(255,255,255,0.08)',
                                            }}
                                        >
                                            <span className="text-lg">{meta.emoji}</span>
                                            <p className="text-xs font-medium text-white/80 mt-1">{meta.label}</p>
                                            <p className="text-[10px] text-white/30 mt-0.5">{meta.description}</p>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setEditingUser(null)}
                                    className="px-4 py-2 rounded-xl text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={handleChangeRole}
                                    disabled={newRole === editingUser.currentRole || loading === editingUser.id}
                                    className="px-5 py-2 rounded-xl text-sm font-medium text-white disabled:opacity-40 transition-all"
                                    style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}
                                >
                                    {loading === editingUser.id ? 'Saving...' : 'Save Role'}
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toast */}
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-medium text-white ${
                            toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                        style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}
                    >
                        {toast.type === 'success' ? '✓ ' : '✗ '}{toast.message}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
