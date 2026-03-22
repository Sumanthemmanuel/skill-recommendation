import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, doc, updateDoc, serverTimestamp, type Timestamp } from 'firebase/firestore';
import { validateCredentials, TEAM_CREDENTIALS } from '../lib/teamCredentials';
import { updateApprovalStatus, finalizeRegistration, type RegistrationDraft } from '../lib/registrationService';
import VideoLoadingScreen from '../components/ui/VideoLoadingScreen';

type LeadRole = 'captain' | 'clubLead' | 'legalLead' | 'culturalLead';

const ROLE_MAP: Record<string, LeadRole> = {
    'lead_sumanth': 'captain',
    'outreach_doddana': 'clubLead',
    'legal_sunil': 'legalLead',
    'cultural_raj': 'culturalLead'
};

const ROLE_LABELS: Record<LeadRole, string> = {
    'captain': 'Captain Approval',
    'clubLead': 'Club Lead Approval',
    'legalLead': 'Legal Lead Approval',
    'culturalLead': 'Cultural Lead Approval'
};

export default function RegistrationApprovals() {
    const [user, setUser] = useState<{ username: string; role: LeadRole } | null>(null);
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [registrations, setRegistrations] = useState<(RegistrationDraft & { id: string })[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedReg, setSelectedReg] = useState<(RegistrationDraft & { id: string }) | null>(null);
    const [comment, setComment] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const member = validateCredentials(credentials.username, credentials.password);
        if (member && ROLE_MAP[member.username]) {
            setUser({ username: member.username, role: ROLE_MAP[member.username] });
        } else {
            setError('Invalid credentials or unauthorized role.');
        }
    };

    useEffect(() => {
        if (user) {
            fetchRegistrations();
        }
    }, [user]);

    const fetchRegistrations = async () => {
        if (!db) return;
        setLoading(true);
        try {
            // Fetch registrations that are pending approval
            const q = query(
                collection(db, 'club_registrations'),
                where('completed', '==', true),
                where('status', 'not-in', ['approved', 'rejected', 'draft'])
            );
            const snapshot = await getDocs(q);
            const regs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as RegistrationDraft & { id: string }));
            setRegistrations(regs);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (regId: string, status: 'approved' | 'rejected') => {
        if (!user) return;
        setLoading(true);
        try {
            await updateApprovalStatus(regId, user.role, status, comment);

            // Check if all needed approvals are done to promote to 'approved'
            // For simplicity in this UI, we just update the specific leaf.
            // A more robust system would check if all (Captain, Club, Legal, Cultural) are approved.

            await fetchRegistrations();
            setSelectedReg(null);
            setComment('');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-[#020202] text-white flex items-center justify-center p-6">
                <VideoLoadingScreen message="Lead Authorization Required..." />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 w-full max-w-md bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl"
                >
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-black italic uppercase italic tracking-tighter">Lead <span className="text-green-500">Access.</span></h1>
                        <p className="text-gray-500 text-[10px] uppercase tracking-[0.3em] mt-2">Registration Approval Protocol</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Identifier</label>
                            <input
                                type="text"
                                value={credentials.username}
                                onChange={e => setCredentials({ ...credentials, username: e.target.value })}
                                className="w-full bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium"
                                placeholder="Username"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">Passkey</label>
                            <input
                                type="password"
                                value={credentials.password}
                                onChange={e => setCredentials({ ...credentials, password: e.target.value })}
                                className="w-full bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {error && <p className="text-red-500 text-xs text-center font-bold uppercase tracking-wider">{error}</p>}
                        <button
                            type="submit"
                            className="w-full py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-green-500 transition-all"
                        >
                            Authorize
                        </button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020202] text-white p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 sm:mb-12 gap-6">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter">Lead <span className="text-green-500">Dashboard.</span></h1>
                        <p className="text-gray-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-2">Active Role: {user.role.replace('_', ' ')}</p>
                    </div>
                    <button
                        onClick={() => setUser(null)}
                        className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-500/20 hover:border-red-500/30 transition-all"
                    >
                        Deauthorize
                    </button>
                </header>

                {loading && !selectedReg && <p className="text-center text-gray-500 animate-pulse uppercase tracking-[0.5em] text-xs">Synchronizing Data...</p>}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* List Section */}
                    <div className="space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-600 mb-6 flex items-center gap-4">
                            Pending Applications
                            <span className="flex-grow h-px bg-white/5"></span>
                        </h2>
                        {registrations.length === 0 ? (
                            <div className="p-12 text-center bg-white/[0.02] border border-white/5 rounded-[2rem]">
                                <p className="text-gray-600 text-sm italic">All applications processed.</p>
                            </div>
                        ) : (
                            registrations.map(reg => (
                                <motion.div
                                    key={reg.id}
                                    layoutId={reg.id}
                                    onClick={() => setSelectedReg(reg)}
                                    className={`p-6 rounded-3xl border transition-all cursor-pointer group ${selectedReg?.id === reg.id ? 'bg-green-500/10 border-green-500/50' : 'bg-white/[0.03] border-white/10 hover:border-white/30'}`}
                                >
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <h3 className="text-base sm:text-lg font-bold">{reg.institution?.name}</h3>
                                            <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mt-1">{reg.institution?.type} • {reg.institution?.location}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <span className="text-[8px] sm:text-[10px] font-black uppercase bg-white/5 px-3 py-1 rounded-full text-gray-400 group-hover:bg-green-500 group-hover:text-black transition-all">Review</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-2">
                                        {['captain', 'clubLead', 'legalLead', 'culturalLead'].map(role => {
                                            const approval = (reg.approvals as any)?.[role];
                                            return (
                                                <div key={role} className={`w-2 h-2 rounded-full ${approval?.status === 'approved' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : approval?.status === 'rejected' ? 'bg-red-500' : 'bg-white/10'}`} title={role} />
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>

                    {/* Detail Section */}
                    <AnimatePresence mode="wait">
                        {selectedReg ? (
                            <motion.div
                                key="details"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-white/[0.03] border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 lg:sticky lg:top-8 h-fit max-h-[90vh] overflow-y-auto"
                            >
                                <div className="space-y-8">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tighter">Application <span className="text-green-500">Details.</span></h2>
                                            <p className="text-gray-500 text-[8px] sm:text-[10px] uppercase tracking-widest mt-1">Ref: {selectedReg.id}</p>
                                        </div>
                                        <button onClick={() => setSelectedReg(null)} className="text-gray-500 hover:text-white transition-colors p-2">
                                            <span className="material-icons text-xl">close</span>
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                                        <div className="space-y-1">
                                            <p className="text-[8px] sm:text-[10px] font-black uppercase text-gray-600 tracking-widest">Lead Student</p>
                                            <p className="font-bold text-sm sm:text-base">{selectedReg.lead?.name}</p>
                                            <p className="text-[10px] sm:text-xs text-gray-500">{selectedReg.lead?.branch} • {selectedReg.lead?.uid}</p>
                                        </div>
                                        <div className="space-y-1 sm:text-right">
                                            <p className="text-[8px] sm:text-[10px] font-black uppercase text-gray-600 tracking-widest">Coordinator</p>
                                            <p className="font-bold text-sm sm:text-base">{selectedReg.coordinator?.name}</p>
                                            <p className="text-[10px] sm:text-xs text-gray-500">{selectedReg.coordinator?.department}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black uppercase text-gray-600 tracking-widest">Vision (Why Sattva?)</p>
                                        <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl italic text-gray-300 text-sm leading-relaxed">
                                            "{selectedReg.whySattva}"
                                        </div>
                                    </div>


                                    <div className="space-y-4 pt-8 border-t border-white/5">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase text-gray-600 tracking-widest">Review Comment</label>
                                            <textarea
                                                value={comment}
                                                onChange={e => setComment(e.target.value)}
                                                className="w-full bg-white/[0.05] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-medium text-sm h-24 resize-none"
                                                placeholder="Add your notes here..."
                                            />
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button
                                                onClick={() => handleApprove(selectedReg.id, 'rejected')}
                                                disabled={loading}
                                                className="flex-grow py-4 border border-red-500/30 text-red-500 hover:bg-red-500/10 rounded-2xl text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] transition-all disabled:opacity-20"
                                            >
                                                Reject
                                            </button>
                                            <button
                                                onClick={() => handleApprove(selectedReg.id, 'approved')}
                                                disabled={loading}
                                                className="flex-grow py-4 bg-green-500 text-black hover:bg-white rounded-2xl text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] transition-all disabled:opacity-20 shadow-[0_10px_30px_rgba(34,197,94,0.3)]"
                                            >
                                                Approve
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="hidden lg:flex flex-col items-center justify-center bg-white/[0.01] border border-white/5 border-dashed rounded-[3rem] p-20 text-center">
                                <span className="material-icons text-6xl text-white/5 mb-4">quick_reference_all</span>
                                <p className="text-gray-600 text-sm uppercase tracking-[0.3em] font-black italic">Select an application <br /> to proceed with verification</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
            <style>{`
                @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
                * { font-family: 'Outfit', sans-serif; }
            `}</style>
        </div>
    );
}
