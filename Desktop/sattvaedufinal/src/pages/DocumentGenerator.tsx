import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Document types available
const DOCUMENT_TYPES = [
    { id: 'appointment', name: 'Certificate of Appointment', icon: 'badge' },
    { id: 'appreciation', name: 'Appreciation Letter', icon: 'emoji_events' },
    { id: 'experience', name: 'Experience Certificate', icon: 'work_history' },
    { id: 'membership', name: 'Membership Certificate', icon: 'card_membership' },
];

// Co-founders for signatures
const CO_FOUNDERS = [
    { name: 'Sumanth Emmanuel', role: 'Founder & Captain' },
    { name: 'Doddana Gouda Bavital', role: 'Co-Founder & Outreach Lead' },
    { name: 'Sumant Nilavani', role: 'Co-Founder & Research Lead' },
    { name: 'Sunilkumar S Danawade', role: 'Co-Founder & Legal Lead' },
];

const ADMIN_PASSWORD = 'SattvaAdmin@2026';

// Generate reference number
const generateRefNumber = (type: string) => {
    const year = new Date().getFullYear();
    const typeCode = type.toUpperCase().substring(0, 3);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `SATTVA/CERT/${year}/${typeCode}-${random}`;
};

// Format date
const formatDate = (date: string) => {
    const d = new Date(date);
    const day = d.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' :
        day === 2 || day === 22 ? 'nd' :
            day === 3 || day === 23 ? 'rd' : 'th';
    return `${day}${suffix} ${d.toLocaleString('en-US', { month: 'long' })}, ${d.getFullYear()}`;
};

export default function DocumentGenerator() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [showPreview, setShowPreview] = useState(false);
    const [generatedRef, setGeneratedRef] = useState('');
    const previewRef = useRef<HTMLDivElement>(null);

    // Form fields
    const [formData, setFormData] = useState({
        recipientName: '',
        recipientRole: '',
        isCoFounder: false,
        startDate: '',
        endDate: '',
        reason: '',
        responsibilities: '',
        membershipType: 'Core Team',
    });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Invalid password');
        }
    };

    const handleFieldChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleGenerateDocument = () => {
        const refNumber = generateRefNumber(selectedType);
        setGeneratedRef(refNumber);
        setShowPreview(true);

        // Store in localStorage for verification (in production, use a proper database)
        const storedCerts = JSON.parse(localStorage.getItem('sattva_certificates') || '{}');
        storedCerts[refNumber] = {
            name: formData.recipientName,
            role: formData.recipientRole,
            type: DOCUMENT_TYPES.find(t => t.id === selectedType)?.name || '',
            issueDate: formatDate(new Date().toISOString()),
            validUntil: formData.endDate ? formatDate(formData.endDate) : 'N/A',
            status: 'valid',
            createdAt: new Date().toISOString(),
        };
        localStorage.setItem('sattva_certificates', JSON.stringify(storedCerts));
    };

    const handlePrint = () => {
        window.print();
    };

    const resetForm = () => {
        setSelectedType('');
        setShowPreview(false);
        setGeneratedRef('');
        setFormData({
            recipientName: '',
            recipientRole: '',
            isCoFounder: false,
            startDate: '',
            endDate: '',
            reason: '',
            responsibilities: '',
            membershipType: 'Core Team',
        });
    };

    // Login Screen
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
                >
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">
                            <span className="material-icons text-3xl text-white">description</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Document Generator</h1>
                        <p className="text-gray-400 text-sm">Create official Sattva documents</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        {error && (
                            <p className="text-red-400 text-sm text-center">{error}</p>
                        )}
                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-primary to-teal-600 text-white font-bold rounded-xl hover:opacity-90 transition-all"
                        >
                            Access Generator
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <Link to="/team-admin" className="text-gray-400 hover:text-white text-sm">
                            ← Back to Admin Dashboard
                        </Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    // Preview Mode
    if (showPreview) {
        return (
            <div className="min-h-screen bg-gray-100 py-8 px-4">
                {/* Controls */}
                <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
                    <button
                        onClick={resetForm}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                    >
                        <span className="material-icons">arrow_back</span>
                        Create Another
                    </button>
                    <div className="flex gap-3">
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary to-teal-600 text-white font-bold rounded-lg hover:opacity-90"
                        >
                            <span className="material-icons">download</span>
                            Download PDF
                        </button>
                    </div>
                </div>

                {/* Document Preview */}
                <div ref={previewRef} className="max-w-[210mm] mx-auto bg-white shadow-2xl print:shadow-none">
                    <style>{`
                        @media print {
                            @page { size: A4; margin: 0; }
                            body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                        }
                    `}</style>

                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#6B9AC4] via-[#8AB5A8] to-[#8FAE8B] px-8 py-5 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="p-1 bg-white/25 rounded-full border-2 border-white/40">
                                <img src="/logo.png" alt="Sattva" className="w-12 h-12 rounded-full object-cover" />
                            </div>
                            <div className="text-white">
                                <div className="text-2xl font-bold">Sattva</div>
                                <div className="text-xs opacity-90">Mental Health & Wellness Initiative</div>
                            </div>
                        </div>
                        <div className="text-right text-white text-xs bg-white/20 px-4 py-2 rounded-lg">
                            <div>✉ contact@smha.co.in</div>
                            <div>🌐 www.smha.co.in</div>
                            <div>📍 Belagavi, Karnataka, India</div>
                        </div>
                    </div>

                    {/* Accent Line */}
                    <div className="h-1 bg-gradient-to-r from-[#A7C4A0] via-[#6B9AC4] to-[#8FAE8B]" />

                    {/* Content */}
                    <div className="px-10 py-6">
                        {/* Certificate Title */}
                        <div className="text-center mb-4 pb-3 border-b-2 border-gray-100">
                            <h1 className="text-2xl font-bold text-[#6B9AC4] uppercase tracking-wider">
                                {selectedType === 'appointment' && 'Certificate of Appointment'}
                                {selectedType === 'appreciation' && 'Letter of Appreciation'}
                                {selectedType === 'experience' && 'Experience Certificate'}
                                {selectedType === 'membership' && 'Membership Certificate'}
                            </h1>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Official Document</p>
                        </div>

                        {/* Badge */}
                        <div className="text-center mb-4">
                            <span className="inline-block px-4 py-1 bg-gradient-to-r from-[#6B9AC4] to-[#8FAE8B] text-white text-[8px] font-bold uppercase tracking-wider rounded-full">
                                Original Document • Legally Valid
                            </span>
                        </div>

                        {/* REGISTERED DOCUMENT BADGE */}
                        <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-2 rounded-lg mb-4 flex items-center justify-center gap-2 shadow-md">
                            <span className="text-lg">✓</span>
                            <span className="text-sm font-bold uppercase tracking-wider">Registered Document • Verified & Trackable</span>
                        </div>

                        {/* Meta Row - DATE, REF NO, VALID UNTIL - PROMINENTLY VISIBLE */}
                        <div className="grid grid-cols-3 gap-3 mb-5">
                            <div className="bg-gradient-to-br from-blue-100 to-blue-50 px-4 py-3 rounded-lg border-2 border-[#6B9AC4] shadow-sm">
                                <div className="text-[10px] font-bold text-[#6B9AC4] uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <span className="text-sm">📅</span> Date of Issue
                                </div>
                                <div className="text-base font-bold text-gray-900">{formatDate(new Date().toISOString())}</div>
                            </div>
                            <div className="bg-gradient-to-br from-teal-100 to-teal-50 px-4 py-3 rounded-lg border-2 border-[#8FAE8B] shadow-sm">
                                <div className="text-[10px] font-bold text-[#8FAE8B] uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <span className="text-sm">🔖</span> Reference No.
                                </div>
                                <div className="text-base font-bold font-mono text-gray-900">{generatedRef}</div>
                            </div>
                            {formData.endDate ? (
                                <div className="bg-gradient-to-br from-amber-100 to-amber-50 px-4 py-3 rounded-lg border-2 border-amber-400 shadow-sm">
                                    <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                                        <span className="text-sm">⏳</span> Valid Until
                                    </div>
                                    <div className="text-base font-bold text-gray-900">{formatDate(formData.endDate)}</div>
                                </div>
                            ) : (
                                <div className="bg-gradient-to-br from-green-100 to-green-50 px-4 py-3 rounded-lg border-2 border-green-400 shadow-sm">
                                    <div className="text-[10px] font-bold text-green-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                                        <span className="text-sm">✓</span> Validity
                                    </div>
                                    <div className="text-base font-bold text-gray-900">Perpetual</div>
                                </div>
                            )}
                        </div>

                        {/* To Section */}
                        <p className="text-sm font-semibold mb-3">To Whom It May Concern,</p>

                        {/* SUBJECT - PROMINENTLY VISIBLE */}
                        <div className="bg-gradient-to-r from-blue-100 via-teal-50 to-green-100 px-5 py-4 rounded-xl border-l-4 border-[#6B9AC4] mb-5 shadow-sm">
                            <div className="text-xs font-bold text-[#6B9AC4] uppercase tracking-wider mb-2 flex items-center gap-2">
                                <span className="text-base">📋</span> Subject
                            </div>
                            <div className="text-base font-bold text-gray-900 leading-relaxed">
                                {selectedType === 'appointment' && `Certificate of Appointment as ${formData.recipientRole} – ${formData.recipientName}${formData.isCoFounder ? ' (Co-Founder)' : ''}`}
                                {selectedType === 'appreciation' && `Letter of Appreciation – ${formData.recipientName}`}
                                {selectedType === 'experience' && `Experience Certificate – ${formData.recipientName}`}
                                {selectedType === 'membership' && `Membership Certificate – ${formData.recipientName}`}
                            </div>
                        </div>

                        {/* Body */}
                        <div className="text-[11px] leading-relaxed text-gray-700 space-y-2 text-justify">
                            {selectedType === 'appointment' && (
                                <>
                                    <p>
                                        This is to officially certify that <strong className="text-gray-900">{formData.recipientName}</strong>,
                                        {formData.isCoFounder && <strong className="text-[#6B9AC4]"> Co-Founder</strong>} of <strong>Sattva - Mental Health & Wellness Initiative</strong>,
                                        has been duly appointed and will be serving as the <strong className="text-[#6B9AC4]">{formData.recipientRole}</strong> of the organization.
                                    </p>
                                    {formData.startDate && formData.endDate && (
                                        <p>
                                            The tenure of this appointment shall commence from <strong className="text-[#8FAE8B]">{formatDate(formData.startDate)}</strong> and
                                            continue until <strong className="text-[#8FAE8B]">{formatDate(formData.endDate)}</strong>.
                                        </p>
                                    )}
                                    {formData.responsibilities && (
                                        <p>
                                            {formData.recipientName.split(' ')[0]} shall be responsible for {formData.responsibilities}.
                                        </p>
                                    )}
                                </>
                            )}

                            {selectedType === 'appreciation' && (
                                <>
                                    <p>
                                        This is to express our sincere appreciation and gratitude to <strong className="text-gray-900">{formData.recipientName}</strong> for their
                                        outstanding contributions to <strong>Sattva - Mental Health & Wellness Initiative</strong>.
                                    </p>
                                    {formData.reason && <p>{formData.reason}</p>}
                                    <p>
                                        We recognize and celebrate their dedication, commitment, and positive impact on our mission to promote mental health awareness
                                        among Indian students. Their efforts have been invaluable to our organization.
                                    </p>
                                </>
                            )}

                            {selectedType === 'experience' && (
                                <>
                                    <p>
                                        This is to certify that <strong className="text-gray-900">{formData.recipientName}</strong> has served at
                                        <strong> Sattva - Mental Health & Wellness Initiative</strong> as <strong className="text-[#6B9AC4]">{formData.recipientRole}</strong>.
                                    </p>
                                    {formData.startDate && formData.endDate && (
                                        <p>
                                            The period of service was from <strong className="text-[#8FAE8B]">{formatDate(formData.startDate)}</strong> to
                                            <strong className="text-[#8FAE8B]"> {formatDate(formData.endDate)}</strong>.
                                        </p>
                                    )}
                                    {formData.responsibilities && (
                                        <p>During their tenure, {formData.recipientName.split(' ')[0]} was responsible for {formData.responsibilities}.</p>
                                    )}
                                    <p>
                                        We wish them all the best in their future endeavors and thank them for their contributions to our organization.
                                    </p>
                                </>
                            )}

                            {selectedType === 'membership' && (
                                <>
                                    <p>
                                        This is to certify that <strong className="text-gray-900">{formData.recipientName}</strong> is an official
                                        <strong className="text-[#6B9AC4]"> {formData.membershipType}</strong> member of
                                        <strong> Sattva - Mental Health & Wellness Initiative</strong>.
                                    </p>
                                    {formData.startDate && (
                                        <p>
                                            Membership effective from <strong className="text-[#8FAE8B]">{formatDate(formData.startDate)}</strong>.
                                        </p>
                                    )}
                                    <p>
                                        As a member, {formData.recipientName.split(' ')[0]} is entitled to all rights and privileges accorded to {formData.membershipType} members
                                        and is committed to upholding the values and mission of Sattva.
                                    </p>
                                </>
                            )}
                        </div>

                        {/* Declaration */}
                        <div className="bg-gray-50 border border-gray-200 rounded p-3 my-4">
                            <div className="text-[8px] font-bold text-[#6B9AC4] uppercase mb-1">Official Declaration</div>
                            <p className="text-[10px] text-gray-600 leading-relaxed">
                                We, the undersigned Co-Founders of Sattva, hereby certify that all information in this document is true and verifiable.
                                This document is valid for all official purposes.
                            </p>
                        </div>

                        {/* Seal */}
                        <div className="flex justify-center my-4">
                            <div className="w-16 h-16 rounded-full border-2 border-[#6B9AC4] bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center justify-center relative">
                                <div className="absolute w-14 h-14 rounded-full border border-dashed border-[#6B9AC4]" />
                                <span className="text-[5px] font-bold text-[#6B9AC4] absolute top-1">★ OFFICIAL SEAL ★</span>
                                <img src="/logo.png" alt="Seal" className="w-7 h-7 rounded-full object-cover" />
                                <span className="text-[5px] font-semibold text-[#8FAE8B] absolute bottom-1">Sattva • Est. 2025</span>
                            </div>
                        </div>

                        {/* Signatures */}
                        <div className="mb-4">
                            <div className="text-[9px] font-bold text-[#6B9AC4] uppercase text-center mb-3">Authorized Signatories</div>
                            <div className="grid grid-cols-4 gap-2">
                                {CO_FOUNDERS.map((founder) => (
                                    <div key={founder.name} className="bg-green-50 p-2 rounded border border-green-200 text-center">
                                        <div className="h-6 border-b-2 border-[#8FAE8B] mb-1" />
                                        <div className="text-[9px] font-bold text-gray-900">{founder.name}</div>
                                        <div className="text-[7px] text-gray-600">{founder.role}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Verification - PROMINENTLY VISIBLE */}
                        <div className="bg-gradient-to-r from-blue-100 via-indigo-50 to-blue-100 border-2 border-[#6B9AC4] rounded-lg p-4 mb-4">
                            <div className="text-center">
                                <div className="text-xs font-bold text-[#6B9AC4] uppercase tracking-wider mb-2 flex items-center justify-center gap-2">
                                    <span className="text-base">🔍</span> Document Verification
                                </div>
                                <div className="bg-white px-4 py-2 rounded-lg border border-blue-200 inline-block mb-2">
                                    <span className="text-[10px] text-gray-500 block">Reference Number</span>
                                    <span className="text-sm font-bold font-mono text-gray-900">{generatedRef}</span>
                                </div>
                                <p className="text-[11px] text-gray-700">
                                    Verify this document at <strong className="text-[#6B9AC4]">www.smha.co.in/verify</strong>
                                </p>
                                <p className="text-[9px] text-gray-500 mt-1">
                                    For queries: contact@smha.co.in | This document is electronically registered
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-8 py-2 border-t flex justify-between items-center text-[8px] text-gray-500">
                        <div>
                            <div>Sattva - Mental Health & Wellness Initiative</div>
                            <div>Non-Profit Organization | Belagavi, Karnataka, India</div>
                        </div>
                        <div className="bg-gradient-to-r from-blue-50 to-green-50 px-3 py-1 rounded-full border border-blue-200 text-center">
                            <div className="text-[10px] font-bold text-[#6B9AC4]">www.smha.co.in</div>
                            <div className="text-[7px] text-[#8FAE8B] italic">"Your Mind Matters"</div>
                        </div>
                        <div className="text-right">
                            <div>Page 1 of 1</div>
                            <div>Issued: {new Date().toLocaleDateString('en-GB')}</div>
                        </div>
                    </div>

                    {/* Bottom Accent */}
                    <div className="h-1 bg-gradient-to-r from-[#6B9AC4] via-[#8FAE8B] to-[#A7C4A0]" />
                </div>
            </div>
        );
    }

    // Form Mode
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white py-8 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">
                            <span className="material-icons text-2xl">description</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Document Generator</h1>
                            <p className="text-gray-400 text-sm">Create official Sattva documents</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            to="/team-admin"
                            className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm"
                        >
                            ← Admin Dashboard
                        </Link>
                        <button
                            onClick={() => setIsAuthenticated(false)}
                            className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Step 1: Select Document Type */}
                {!selectedType ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h2 className="text-lg font-semibold mb-4">Select Document Type</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {DOCUMENT_TYPES.map((type) => (
                                <button
                                    key={type.id}
                                    onClick={() => setSelectedType(type.id)}
                                    className="p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:bg-white/10 hover:border-primary transition-all text-center group"
                                >
                                    <span className="material-icons text-4xl text-primary mb-3 group-hover:scale-110 transition-transform">
                                        {type.icon}
                                    </span>
                                    <p className="font-medium">{type.name}</p>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    /* Step 2: Fill Details */
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold flex items-center gap-2">
                                <span className="material-icons text-primary">
                                    {DOCUMENT_TYPES.find(t => t.id === selectedType)?.icon}
                                </span>
                                {DOCUMENT_TYPES.find(t => t.id === selectedType)?.name}
                            </h2>
                            <button
                                onClick={() => setSelectedType('')}
                                className="text-gray-400 hover:text-white text-sm"
                            >
                                ← Change Type
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Recipient Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Recipient Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.recipientName}
                                    onChange={(e) => handleFieldChange('recipientName', e.target.value)}
                                    placeholder="Full name as it appears on document"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                                    required
                                />
                            </div>

                            {/* Role (for appointment/experience) */}
                            {(selectedType === 'appointment' || selectedType === 'experience') && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        {selectedType === 'appointment' ? 'Position/Role *' : 'Role Held *'}
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.recipientRole}
                                        onChange={(e) => handleFieldChange('recipientRole', e.target.value)}
                                        placeholder="e.g., Captain, Research Lead, Volunteer"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            )}

                            {/* Co-Founder checkbox (for appointment) */}
                            {selectedType === 'appointment' && (
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="isCoFounder"
                                        checked={formData.isCoFounder}
                                        onChange={(e) => handleFieldChange('isCoFounder', e.target.checked)}
                                        className="w-5 h-5 rounded border-white/20 text-primary focus:ring-primary"
                                    />
                                    <label htmlFor="isCoFounder" className="text-sm text-gray-300">
                                        Recipient is a Co-Founder
                                    </label>
                                </div>
                            )}

                            {/* Membership Type */}
                            {selectedType === 'membership' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Membership Type
                                    </label>
                                    <select
                                        value={formData.membershipType}
                                        onChange={(e) => handleFieldChange('membershipType', e.target.value)}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="Core Team">Core Team</option>
                                        <option value="Volunteer">Volunteer</option>
                                        <option value="Ambassador">Ambassador</option>
                                        <option value="Advisory Board">Advisory Board</option>
                                    </select>
                                </div>
                            )}

                            {/* Start Date */}
                            {(selectedType === 'appointment' || selectedType === 'experience' || selectedType === 'membership') && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        {selectedType === 'membership' ? 'Member Since' : 'Start Date'}
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.startDate}
                                        onChange={(e) => handleFieldChange('startDate', e.target.value)}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            )}

                            {/* End Date */}
                            {(selectedType === 'appointment' || selectedType === 'experience') && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        End Date / Valid Until
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.endDate}
                                        onChange={(e) => handleFieldChange('endDate', e.target.value)}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            )}

                            {/* Reason (for appreciation) */}
                            {selectedType === 'appreciation' && (
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Reason for Appreciation
                                    </label>
                                    <textarea
                                        value={formData.reason}
                                        onChange={(e) => handleFieldChange('reason', e.target.value)}
                                        placeholder="Describe the contributions and achievements..."
                                        rows={3}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                                    />
                                </div>
                            )}

                            {/* Responsibilities */}
                            {(selectedType === 'appointment' || selectedType === 'experience') && (
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Key Responsibilities (optional)
                                    </label>
                                    <textarea
                                        value={formData.responsibilities}
                                        onChange={(e) => handleFieldChange('responsibilities', e.target.value)}
                                        placeholder="e.g., strategic leadership, team management, outreach programs..."
                                        rows={2}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Generate Button */}
                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={handleGenerateDocument}
                                disabled={!formData.recipientName}
                                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-teal-600 text-white font-bold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="material-icons">auto_awesome</span>
                                Generate Document
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
