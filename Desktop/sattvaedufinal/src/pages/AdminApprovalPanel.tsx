/**
 * Admin Approval Panel
 * 
 * Allows admins to view, approve, and reject pending user registrations.
 * Features real-time updates via Firestore onSnapshot.
 */

import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
    subscribeToPendingUsers,
    subscribeToAllUsers,
    approveUser,
    rejectUser,
    type ClubUser,
} from '../lib/clubUserService';
import { STATUS_META, ROLE_META, type UserStatus, USER_STATUSES } from '../lib/rbac';

const glassCard: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '1.25rem',
};

type TabKey = 'pending' | 'all';

export default function AdminApprovalPanel() {
    const { user } = useAuth();
    const [tab, setTab] = useState<TabKey>('pending');
    const [pendingUsers, setPendingUsers] = useState<ClubUser[]>([]);
    const [allUsers, setAllUsers] = useState<ClubUser[]>([]);
    const [search, setSearch] = useState('');
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [rejectModal, setRejectModal] = useState<{ userId: string; name: string } | null>(null);
    const [rejectReason, setRejectReason] = useState('');
    const [statusFilter, setStatusFilter] = useState<UserStatus | 'ALL'>('ALL');
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    // Real-time subscriptions
    useEffect(() => {
        const unsub1 = subscribeToPendingUsers(setPendingUsers);
        const unsub2 = subscribeToAllUsers(setAllUsers);
        return () => { unsub1(); unsub2(); };
    }, []);

    // Auto-dismiss toast
    useEffect(() => {
        if (toast) {
            const t = setTimeout(() => setToast(null), 3500);
            return () => clearTimeout(t);
        }
    }, [toast]);

    const showToast = useCallback((message: string, type: 'success' | 'error') => {
        setToast({ message, type });
    }, []);

    // Filter users based on search and status
    const currentUsers = tab === 'pending' ? pendingUsers : allUsers;
    const filteredUsers = currentUsers.filter(u => {
        const matchesSearch = !search || 
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase()) ||
            (u.college || '').toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'ALL' || u.status === statusFilter;
        return matchesSearch && (tab === 'pending' || matchesStatus);
    });

    const handleApprove = async (userId: string) => {
        if (!user?.id) return;
        setActionLoading(userId);
        try {
            await approveUser(userId, user.id);
            showToast('User approved successfully', 'success');
            setSelectedIds(prev => { const n = new Set(prev); n.delete(userId); return n; });
        } catch (err) {
            showToast('Failed to approve user', 'error');
            console.error(err);
        } finally {
            setActionLoading(null);
        }
    };

    const handleReject = async () => {
        if (!user?.id || !rejectModal) return;
        setActionLoading(rejectModal.userId);
        try {
            await rejectUser(rejectModal.userId, user.id, rejectReason);
            showToast('User rejected', 'success');
            setSelectedIds(prev => { const n = new Set(prev); n.delete(rejectModal.userId); return n; });
        } catch (err) {
            showToast('Failed to reject user', 'error');
            console.error(err);
        } finally {
            setActionLoading(null);
            setRejectModal(null);
            setRejectReason('');
        }
    };

    const handleBulkApprove = async () => {
        if (!user?.id) return;
        for (const id of selectedIds) {
            await approveUser(id, user.id).catch(console.error);
        }
        setSelectedIds(new Set());
        showToast(`${selectedIds.size} users approved`, 'success');
    };

    const toggleSelect = (id: string) => {
        setSelectedIds(prev => {
            const n = new Set(prev);
            if (n.has(id)) n.delete(id); else n.add(id);
            return n;
        });
    };

    const toggleSelectAll = () => {
        if (selectedIds.size === filteredUsers.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(filteredUsers.map(u => u.id)));
        }
    };

    const formatDate = (ts: string | { toDate?: () => Date } | null) => {
        if (!ts) return '—';
        let d: Date;
        if (typeof ts === 'string') {
            d = new Date(ts);
        } else if (ts.toDate) {
            d = ts.toDate();
        } else {
            return '—';
        }
        return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <div className="min-h-screen text-white"
            style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0d0d1a 100%)' }}>
            {/* Background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute w-[500px] h-[500px] rounded-full opacity-[0.03]"
                    style={{ background: 'radial-gradient(circle, #f59e0b, transparent)', top: '-5%', right: '-5%' }} />
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
                >
                    <div>
                        <Link to="/admin" className="text-white/40 hover:text-white/60 text-sm mb-2 inline-flex items-center gap-1 transition-colors">
                            ← Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-bold">
                            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                                User Approvals
                            </span>
                        </h1>
                        <p className="text-white/50 mt-1">{pendingUsers.length} pending · {allUsers.length} total</p>
                    </div>
                    {selectedIds.size > 0 && tab === 'pending' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-3"
                        >
                            <span className="text-sm text-white/50">{selectedIds.size} selected</span>
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={handleBulkApprove}
                                className="px-4 py-2 rounded-xl text-sm font-medium text-white"
                                style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
                            >
                                ✓ Approve All
                            </motion.button>
                        </motion.div>
                    )}
                </motion.div>

                {/* Tabs + Search */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        {(['pending', 'all'] as TabKey[]).map(t => (
                            <button
                                key={t}
                                onClick={() => { setTab(t); setSelectedIds(new Set()); }}
                                className={`px-5 py-2.5 text-sm font-medium transition-all ${
                                    tab === t 
                                        ? 'bg-white/10 text-white' 
                                        : 'text-white/40 hover:text-white/60'
                                }`}
                            >
                                {t === 'pending' ? `⏳ Pending (${pendingUsers.length})` : `👥 All Users (${allUsers.length})`}
                            </button>
                        ))}
                    </div>
                    <div className="flex-1 flex gap-3">
                        <div className="flex-1 relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">🔍</span>
                            <input
                                type="text"
                                placeholder="Search by name, email, or college..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-white/30 outline-none"
                                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                            />
                        </div>
                        {tab === 'all' && (
                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value as UserStatus | 'ALL')}
                                className="px-3 py-2.5 rounded-xl text-sm text-white outline-none cursor-pointer"
                                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                            >
                                <option value="ALL">All Statuses</option>
                                {Object.values(USER_STATUSES).map(s => (
                                    <option key={s} value={s}>{STATUS_META[s].icon} {STATUS_META[s].label}</option>
                                ))}
                            </select>
                        )}
                    </div>
                </div>

                {/* Users List */}
                <div className="space-y-3">
                    {/* Select all checkbox for pending */}
                    {tab === 'pending' && filteredUsers.length > 0 && (
                        <div className="flex items-center gap-3 px-4 py-2">
                            <input
                                type="checkbox"
                                checked={selectedIds.size === filteredUsers.length && filteredUsers.length > 0}
                                onChange={toggleSelectAll}
                                className="w-4 h-4 rounded accent-violet-500"
                            />
                            <span className="text-xs text-white/40">Select All</span>
                        </div>
                    )}

                    <AnimatePresence mode="popLayout">
                        {filteredUsers.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-16"
                                style={glassCard}
                            >
                                <div className="text-5xl mb-3">{tab === 'pending' ? '🎉' : '🔍'}</div>
                                <p className="text-white/50">
                                    {tab === 'pending'
                                        ? 'No pending approvals — all caught up!'
                                        : search ? 'No users match your search' : 'No users found'}
                                </p>
                            </motion.div>
                        ) : (
                            filteredUsers.map((u, i) => (
                                <motion.div
                                    key={u.id}
                                    layout
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03 } }}
                                    exit={{ opacity: 0, x: -100 }}
                                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5"
                                    style={glassCard}
                                >
                                    {/* Checkbox */}
                                    {tab === 'pending' && (
                                        <input
                                            type="checkbox"
                                            checked={selectedIds.has(u.id)}
                                            onChange={() => toggleSelect(u.id)}
                                            className="w-4 h-4 rounded accent-violet-500 shrink-0"
                                        />
                                    )}

                                    {/* Avatar */}
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-lg font-bold"
                                        style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa' }}>
                                        {u.name.charAt(0).toUpperCase()}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <p className="font-semibold text-white truncate">{u.name}</p>
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${STATUS_META[u.status]?.bgColor || 'bg-gray-500/20'} ${STATUS_META[u.status]?.color || 'text-gray-400'}`}>
                                                {STATUS_META[u.status]?.label || u.status}
                                            </span>
                                            {u.role && ROLE_META[u.role] && (
                                                <span className="text-[10px] text-white/30">
                                                    {ROLE_META[u.role].emoji} {ROLE_META[u.role].label}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-white/40 truncate">{u.email}</p>
                                        <div className="flex items-center gap-4 mt-1 text-xs text-white/30">
                                            {u.college && <span>🏫 {u.college}</span>}
                                            <span>📅 {formatDate(u.createdAt)}</span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    {u.status === 'PENDING' && (
                                        <div className="flex items-center gap-2 shrink-0">
                                            <motion.button
                                                whileHover={{ scale: 1.06 }}
                                                whileTap={{ scale: 0.94 }}
                                                onClick={() => handleApprove(u.id)}
                                                disabled={actionLoading === u.id}
                                                className="px-4 py-2 rounded-xl text-sm font-medium text-white disabled:opacity-50 transition-all"
                                                style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
                                            >
                                                {actionLoading === u.id ? '...' : '✓ Approve'}
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.06 }}
                                                whileTap={{ scale: 0.94 }}
                                                onClick={() => setRejectModal({ userId: u.id, name: u.name })}
                                                disabled={actionLoading === u.id}
                                                className="px-4 py-2 rounded-xl text-sm font-medium text-red-400 disabled:opacity-50 transition-all"
                                                style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}
                                            >
                                                ✗ Reject
                                            </motion.button>
                                        </div>
                                    )}
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Reject Confirmation Modal */}
            <AnimatePresence>
                {rejectModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setRejectModal(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-md p-6"
                            style={glassCard}
                        >
                            <h3 className="text-lg font-semibold text-white mb-1">Reject User</h3>
                            <p className="text-sm text-white/50 mb-4">
                                Reject <strong className="text-white/80">{rejectModal.name}</strong>?
                            </p>
                            <textarea
                                placeholder="Reason for rejection (optional)"
                                value={rejectReason}
                                onChange={e => setRejectReason(e.target.value)}
                                rows={3}
                                className="w-full p-3 rounded-xl text-sm text-white placeholder-white/30 resize-none outline-none mb-4"
                                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                            />
                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setRejectModal(null)}
                                    className="px-4 py-2 rounded-xl text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={handleReject}
                                    className="px-5 py-2 rounded-xl text-sm font-medium text-white"
                                    style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}
                                >
                                    Confirm Reject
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
