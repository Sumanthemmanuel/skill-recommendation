import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
    const { user, updateProfileData, logout } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [editData, setEditData] = useState({
        name: user?.name || '',
        fatherName: user?.fatherName || '',
        motherName: user?.motherName || '',
        phone: user?.phone || '',
        address: user?.address || '',
        college: user?.college || ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateProfileData(editData);
            setIsEditing(false);
        } catch (err) {
            console.error("Failed to update profile", err);
            alert("Update failed. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const initial = user?.name?.charAt(0).toUpperCase() || 'S';

    return (
        <div className="min-h-screen bg-[#020202] text-white selection:bg-green-500 font-['Outfit']">
            {/* Ultra Visual Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-green-500/10 rounded-full blur-[120px] animate-pulse will-change-transform" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] will-change-transform" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
                {/* Header Section */}
                <header className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left w-full md:w-auto">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="relative group"
                        >
                            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[2.5rem] bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center text-5xl sm:text-6xl font-black shadow-[0_20px_50px_rgba(34,197,94,0.3)] border-4 border-white/10 overflow-hidden">
                                {user?.picture ? (
                                    <img src={user.picture} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span>{initial}</span>
                                )}
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white text-black rounded-2xl flex items-center justify-center shadow-lg border-4 border-[#020202] cursor-pointer hover:bg-green-500 transition-colors">
                                <span className="material-icons text-xl">edit</span>
                            </div>
                        </motion.div>

                        <div>
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                <span className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-500 text-[10px] font-black uppercase tracking-widest">Sattva Circle Member</span>
                                <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">Reg ID: {user?.regNo || 'SATTVA-' + user?.id.slice(0, 6).toUpperCase()}</span>
                            </div>
                            <h1 className="text-4xl sm:text-6xl font-black italic uppercase tracking-tighter mb-2">{user?.name}</h1>
                            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs">
                                {user?.college || 'Student-Led Movement Partner'}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 w-full md:w-auto">
                        <button
                            onClick={logout}
                            className="flex-1 md:flex-none px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-500 transition-all"
                        >
                            Logout
                        </button>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="flex-1 md:flex-none px-8 py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-500 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
                        >
                            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Column 1: Personal Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <div className="backdrop-blur-3xl bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 sm:p-12">
                            <h2 className="text-xl font-black uppercase tracking-wider mb-8 flex items-center gap-3">
                                <span className="w-8 h-[2px] bg-green-500" />
                                Personal Identity
                            </h2>

                            <AnimatePresence mode="wait">
                                {isEditing ? (
                                    <motion.div
                                        key="editing"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                                    >
                                        <div className="space-y-6 sm:col-span-2">
                                            <div className="group">
                                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    value={editData.name}
                                                    onChange={e => setEditData({ ...editData, name: e.target.value })}
                                                    className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-bold"
                                                />
                                            </div>
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Father's Name</label>
                                            <input
                                                type="text"
                                                value={editData.fatherName}
                                                onChange={e => setEditData({ ...editData, fatherName: e.target.value })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-bold"
                                            />
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Mother's Name</label>
                                            <input
                                                type="text"
                                                value={editData.motherName}
                                                onChange={e => setEditData({ ...editData, motherName: e.target.value })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-bold"
                                            />
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Mobile Number</label>
                                            <input
                                                type="text"
                                                value={editData.phone}
                                                onChange={e => setEditData({ ...editData, phone: e.target.value })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-bold"
                                            />
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">College/University</label>
                                            <input
                                                type="text"
                                                value={editData.college}
                                                onChange={e => setEditData({ ...editData, college: e.target.value })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-bold"
                                            />
                                        </div>
                                        <div className="group sm:col-span-2">
                                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Residential Address</label>
                                            <textarea
                                                value={editData.address}
                                                onChange={e => setEditData({ ...editData, address: e.target.value })}
                                                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-green-500/50 transition-all font-bold min-h-[100px] resize-none"
                                            />
                                        </div>
                                        <div className="sm:col-span-2 pt-4">
                                            <button
                                                onClick={handleSave}
                                                disabled={isSaving}
                                                className="w-full py-5 bg-green-500 text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-white transition-all disabled:opacity-50"
                                            >
                                                {isSaving ? 'Updating Registry...' : 'Save Profile Changes'}
                                            </button>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="viewing"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-12"
                                    >
                                        {[
                                            { label: "Father's Name", value: user?.fatherName || 'Not Set' },
                                            { label: "Mother's Name", value: user?.motherName || 'Not Set' },
                                            { label: "Mobile Number", value: user?.phone || 'Not Set' },
                                            { label: "Email ID", value: user?.email },
                                            { label: "Institution", value: user?.college || 'Not Set', full: true },
                                            { label: "Address", value: user?.address || 'Not Set', full: true },
                                        ].map((field, idx) => (
                                            <div key={idx} className={`${field.full ? 'sm:col-span-2' : ''} space-y-1`}>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{field.label}</p>
                                                <p className="text-lg font-bold text-white/90">{field.value}</p>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Tabs / Applications Section */}
                        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                            {['Live Examinations', 'My Applications', 'Applications History'].map((tab, idx) => (
                                <button key={tab} className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${idx === 0 ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-white/5 text-white/40 border border-white/10 hover:bg-white/10'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="backdrop-blur-3xl bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 text-center text-gray-600 font-bold uppercase tracking-[0.2em] text-[10px]">
                            No active applications found in the current cycle.
                        </div>
                    </motion.div>

                    {/* Column 2: Action Hub */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        {/* Certificate Card */}
                        <div className="group relative overflow-hidden backdrop-blur-3xl bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.06] transition-all cursor-pointer">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <span className="material-icons text-blue-500">workspace_premium</span>
                                </div>
                                <h3 className="text-xl font-black uppercase tracking-wider mb-2">Admission Certificate</h3>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Download your official membership credentials and access keys.</p>
                                <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest">
                                    Download Now <span className="material-icons text-xs">arrow_forward</span>
                                </div>
                            </div>
                            <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full w-full bg-green-500/50" />
                            </div>
                            <p className="mt-2 text-[8px] font-black text-green-500 uppercase tracking-widest text-center">Membership Status: Active</p>
                        </div>

                        {/* Result Card */}
                        <div className="group relative overflow-hidden backdrop-blur-3xl bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.06] transition-all cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-green-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <span className="material-icons text-green-500">analytics</span>
                                </div>
                                <h3 className="text-xl font-black uppercase tracking-wider mb-2">Assessment Result</h3>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">View your detailed mental wellbeing report and competency metrics.</p>
                                <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-green-500 uppercase tracking-widest">
                                    View Report <span className="material-icons text-xs">arrow_forward</span>
                                </div>
                            </div>
                            <div className="mt-6 h-1 w-full bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                            <p className="mt-2 text-[8px] font-black text-green-500 uppercase tracking-widest text-center">Result is available!</p>
                        </div>

                        {/* Footer / Logo */}
                        <div className="pt-8 flex flex-col items-center gap-4 opacity-30">
                            <img src="/logo.png" alt="Sattva" className="w-12 h-12 grayscale" />
                            <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] text-center leading-loose">
                                Sattva Profile Registry <br /> Established MMXXVI
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/icon?family=Material+Icons');
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
                
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default Profile;
