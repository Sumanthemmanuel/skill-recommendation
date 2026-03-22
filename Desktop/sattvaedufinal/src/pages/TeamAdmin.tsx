import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { subscribeToActiveSessions, type ActiveSession } from '../lib/teamPresenceService';
import { getAllTeamAssessmentResults, type TeamAssessmentResult } from '../lib/teamAssessmentService';
import { TEAM_CREDENTIALS } from '../lib/teamCredentials';
import { ADMIN_EMAIL, isAdminEmail, sendAdminOTP, verifyAdminOTP, isAdminAuthenticated, adminLogout } from '../lib/adminAuthService';

// Team Appointment Orders with full details for official documents
const TEAM_APPOINTMENTS = [
    {
        order: 1,
        orderNumber: 'SATTVA/APPT/2024/001',
        name: 'Sumanth Emmanuel',
        fatherName: 'Mr. Emmanuel',
        role: 'Founder & Team Lead',
        department: 'Executive Leadership',
        appointmentDate: '2024-01-15',
        status: 'Active',
        duties: [
            'Lead and oversee all organizational operations',
            'Strategic planning and vision implementation',
            'Stakeholder relationship management',
            'Final approval on all major decisions'
        ]
    },
    {
        order: 2,
        orderNumber: 'SATTVA/APPT/2024/002',
        name: 'Doddana Gouda Bavital',
        fatherName: 'Mr. Bavital',
        role: 'Co-founder & Club and Content Head',
        department: 'Content & Community',
        appointmentDate: '2024-01-15',
        status: 'Active',
        duties: [
            'Establish and manage wellness clubs in schools',
            'Create engaging mental health content',
            'Student community building and engagement',
            'Content quality assurance and editorial oversight'
        ]
    },
    {
        order: 3,
        orderNumber: 'SATTVA/APPT/2024/003',
        name: 'Sumant Nilavani',
        fatherName: 'Mr. Nilavani',
        role: 'Co-founder & Research Head',
        department: 'Research & Development',
        appointmentDate: '2024-01-15',
        status: 'Active',
        duties: [
            'Lead research initiatives and methodology development',
            'Ensure evidence-based assessment practices',
            'Data analysis and interpretation',
            'Academic collaboration and publications'
        ]
    },
    {
        order: 4,
        orderNumber: 'SATTVA/APPT/2024/004',
        name: 'Sunilkumar S Danawade',
        fatherName: 'Mr. S Danawade',
        role: 'Co-founder & Legal Head',
        department: 'Legal & Compliance',
        appointmentDate: '2024-01-15',
        status: 'Active',
        duties: [
            'Ensure compliance with mental health regulations',
            'Data protection and privacy law adherence',
            'Draft and review organizational policies',
            'Legal risk assessment and mitigation'
        ]
    },
    {
        order: 5,
        orderNumber: 'SATTVA/APPT/2024/005',
        name: 'Rajkumar',
        fatherName: 'Mr. Rajkumar (Father)',
        role: 'Co-founder & Cultural and Outreach Head',
        department: 'Cultural Affairs & Outreach',
        appointmentDate: '2024-01-15',
        status: 'Active',
        duties: [
            'Bridge cultural understanding in mental health initiatives',
            'Community outreach and awareness programs',
            'Ensure cultural sensitivity in all communications',
            'Develop partnerships with cultural organizations'
        ]
    }
];

// Generate official appointment order document
const generateAppointmentOrder = (member: typeof TEAM_APPOINTMENTS[0]) => {
    const formattedDate = new Date(member.appointmentDate).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Appointment Order - ${member.name}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; font-size: 14px; line-height: 1.7; color: #1e293b; background: #fff; }
        .page { width: 210mm; min-height: 297mm; margin: 0 auto; background: #fff; position: relative; padding: 0; }
        .border-outer { position: absolute; top: 8mm; left: 8mm; right: 8mm; bottom: 8mm; border: 2px solid #6B9AC4; border-radius: 4px; }
        .border-inner { position: absolute; top: 11mm; left: 11mm; right: 11mm; bottom: 11mm; border: 1px solid #8FAE8B; border-radius: 2px; }
        .content-area { padding: 18mm 20mm 15mm 20mm; position: relative; z-index: 1; }
        .letterhead { text-align: center; padding-bottom: 15px; border-bottom: 3px solid #6B9AC4; margin-bottom: 20px; background: linear-gradient(135deg, rgba(107,154,196,0.05) 0%, rgba(143,174,139,0.05) 100%); padding: 15px; border-radius: 8px 8px 0 0; }
        .org-name { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 700; color: #6B9AC4; letter-spacing: 3px; margin-bottom: 3px; }
        .org-subtitle { font-size: 11px; color: #8FAE8B; letter-spacing: 4px; font-weight: 600; text-transform: uppercase; margin-bottom: 5px; }
        .org-tagline { font-style: italic; font-size: 12px; color: #64748b; }
        .org-reg { font-size: 9px; color: #94a3b8; margin-top: 5px; }
        .order-meta { display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 11px; color: #64748b; padding: 10px; background: #f8fafc; border-radius: 6px; }
        .order-ref { font-weight: 600; color: #6B9AC4; }
        .title { text-align: center; margin: 20px 0; }
        .title h1 { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #1e293b; letter-spacing: 3px; padding: 8px 20px; border: 2px solid #6B9AC4; display: inline-block; background: linear-gradient(135deg, rgba(107,154,196,0.1) 0%, rgba(143,174,139,0.1) 100%); border-radius: 4px; }
        .body-content { text-align: justify; margin-bottom: 15px; font-size: 13px; }
        .body-content p { margin-bottom: 12px; text-indent: 40px; }
        .appointee-name { font-weight: 700; font-size: 15px; color: #6B9AC4; }
        .role-highlight { font-weight: 600; color: #8FAE8B; }
        .details-box { background: linear-gradient(135deg, rgba(107,154,196,0.08) 0%, rgba(143,174,139,0.08) 100%); border-left: 4px solid #6B9AC4; padding: 15px 20px; margin: 15px 0; border-radius: 0 8px 8px 0; }
        .detail-line { margin-bottom: 6px; display: flex; font-size: 12px; }
        .detail-label { font-weight: 600; width: 160px; color: #475569; }
        .detail-value { flex: 1; color: #1e293b; }
        .terms-section { margin: 15px 0; padding: 12px; background: #fefce8; border: 1px solid #fef08a; border-radius: 6px; font-size: 11px; }
        .terms-title { font-weight: 700; color: #854d0e; margin-bottom: 8px; font-size: 12px; }
        .terms-list { list-style-type: decimal; margin-left: 20px; color: #713f12; line-height: 1.6; }
        .terms-list li { margin-bottom: 4px; }
        .signature-area { margin-top: 25px; display: flex; justify-content: space-between; align-items: flex-end; }
        .signature-block { text-align: center; width: 160px; }
        .signature-line { border-top: 1px solid #1e293b; padding-top: 6px; margin-top: 45px; }
        .signature-name { font-weight: 600; font-size: 11px; color: #1e293b; }
        .signature-title { font-size: 10px; color: #64748b; }
        .seal-area { text-align: center; }
        .seal-circle { width: 70px; height: 70px; border: 2px solid #6B9AC4; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto; background: linear-gradient(135deg, rgba(107,154,196,0.1) 0%, rgba(143,174,139,0.1) 100%); }
        .seal-text { font-family: 'Playfair Display', serif; font-size: 7px; color: #6B9AC4; text-align: center; line-height: 1.2; font-weight: 600; }
        .founder-block { text-align: center; margin-top: 20px; padding: 12px; background: linear-gradient(135deg, rgba(107,154,196,0.1) 0%, rgba(143,174,139,0.1) 100%); border-radius: 8px; border: 1px solid #6B9AC4; }
        .founder-title { font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 5px; }
        .founder-name { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 700; color: #6B9AC4; }
        .founder-designation { font-size: 11px; color: #8FAE8B; font-weight: 600; }
        .footer { position: absolute; bottom: 15mm; left: 20mm; right: 20mm; text-align: center; font-size: 9px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 8px; }
        @media print { body { background: #fff; } .page { margin: 0; box-shadow: none; } }
    </style>
</head>
<body>
    <div class="page">
        <div class="border-outer"></div>
        <div class="border-inner"></div>
        <div class="content-area">
            <div class="letterhead">
                <div class="org-name">SATTVA</div>
                <div class="org-subtitle">Wellness Foundation</div>
                <div class="org-tagline">"Nurturing Minds, Building Futures"</div>
                <div class="org-reg">Student Mental Health Alliance (SMHA) | Registered Organization | Karnataka, India</div>
            </div>
            <div class="order-meta">
                <div><span class="order-ref">Ref: ${member.orderNumber}</span><br/>File No.: SATTVA/HR/2024</div>
                <div style="text-align: right;">Date: ${formattedDate}<br/>Place: Karnataka, India</div>
            </div>
            <div class="title"><h1>APPOINTMENT ORDER</h1></div>
            <div class="body-content">
                <p>In exercise of the powers vested in the Founder and in accordance with the Constitution and Bylaws of Sattva Student-Led Movement, the following appointment is hereby made with effect from the date mentioned herein.</p>
                <p>This is to certify that <span class="appointee-name">${member.name}</span>, S/o or D/o <strong>${member.fatherName}</strong>, has been duly appointed to the position of <span class="role-highlight">${member.role}</span> at Sattva Student-Led Movement, under the <strong>${member.department}</strong>.</p>
            </div>
            <div class="details-box">
                <div class="detail-line"><span class="detail-label">Appointment Order No.</span><span class="detail-value">${member.order}</span></div>
                <div class="detail-line"><span class="detail-label">Full Name</span><span class="detail-value">${member.name}</span></div>
                <div class="detail-line"><span class="detail-label">Designation</span><span class="detail-value">${member.role}</span></div>
                <div class="detail-line"><span class="detail-label">Department</span><span class="detail-value">${member.department}</span></div>
                <div class="detail-line"><span class="detail-label">Effective Date</span><span class="detail-value">${formattedDate}</span></div>
                <div class="detail-line"><span class="detail-label">Status</span><span class="detail-value">${member.status}</span></div>
            </div>
            <div class="terms-section">
                <div class="terms-title">Terms, Conditions & Rules of Sattva Student-Led Movement:</div>
                <ol class="terms-list">
                    <li>The appointee shall abide by all policies, rules, and regulations of Sattva Student-Led Movement.</li>
                    <li>The appointee shall discharge duties with integrity, dedication, and in the best interest of student mental health.</li>
                    <li>All information accessed during service shall be treated as strictly confidential.</li>
                    <li>The appointee shall uphold the core values of compassion, integrity, and excellence.</li>
                    <li>This appointment is subject to the Constitution of Sattva Student-Led Movement and applicable laws of India.</li>
                    <li>The appointee shall report to the Founder and Board of Directors as required.</li>
                </ol>
            </div>
            <div class="body-content">
                <p style="text-indent: 0; margin-top: 10px; font-size: 12px;">The appointee is expected to assume charge with immediate effect and contribute to the Foundation's mission of supporting student mental wellness across India.</p>
            </div>
            <div class="signature-area">
                <div class="signature-block"><div class="signature-line"><div class="signature-name">${member.name}</div><div class="signature-title">Appointee</div></div></div>
                <div class="seal-area"><div class="seal-circle"><div class="seal-text">SATTVA<br/>WELLNESS<br/>FOUNDATION</div></div></div>
                <div class="signature-block"><div class="signature-line"><div class="signature-name">Witness</div><div class="signature-title">Signature</div></div></div>
            </div>
            <div class="founder-block">
                <div class="founder-title">Issued by Authority of</div>
                <div class="founder-name">Sumanth Emmanuel</div>
                <div class="founder-designation">Founder & Supreme Head | Sattva Student-Led Movement</div>
            </div>
        </div>
        <div class="footer">This is an official document of Sattva Student-Led Movement | www.smha.co.in | contact@smha.co.in</div>
    </div>
    <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
        printWindow.document.write(htmlContent);
        printWindow.document.close();
    }
};


export default function TeamAdmin() {
    const [isAuthenticated, setIsAuthenticated] = useState(isAdminAuthenticated());
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [firebaseError, setFirebaseError] = useState<string | null>(null);
    const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([]);
    const [completedResults, setCompletedResults] = useState<(TeamAssessmentResult & { id: string })[]>([]);
    const [activeTab, setActiveTab] = useState<'live' | 'completed' | 'appointments'>('live');
    const [loginStep, setLoginStep] = useState<'email' | 'otp' | 'success'>('email');
    const [isLoading, setIsLoading] = useState(false);
    const [otpData, setOtpData] = useState<{ hash: string; timestamp: number } | null>(null);
    const [countdown, setCountdown] = useState(300); // 5 min
    const [canResend, setCanResend] = useState(false);
    const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

    // Countdown timer for OTP
    useEffect(() => {
        if (loginStep !== 'otp') return;
        if (countdown <= 0) { setCanResend(true); return; }
        const timer = setInterval(() => setCountdown(c => c - 1), 1000);
        return () => clearInterval(timer);
    }, [loginStep, countdown]);

    // Subscribe to active sessions
    useEffect(() => {
        if (!isAuthenticated) return;

        const unsubscribe = subscribeToActiveSessions(
            (sessions) => {
                setActiveSessions(sessions);
                setFirebaseError(null);
            },
            (error) => {
                if (error.message.includes('permission_denied') || error.message.includes('PERMISSION_DENIED')) {
                    setFirebaseError('Firebase permissions not configured. Please update Realtime Database Rules in Firebase Console.');
                } else {
                    setFirebaseError(`Firebase error: ${error.message}`);
                }
            }
        );

        getAllTeamAssessmentResults().then(setCompletedResults).catch((err) => {
            console.error('Error loading completed results:', err);
        });

        return () => { if (unsubscribe) unsubscribe(); };
    }, [isAuthenticated]);

    // Refresh completed results periodically
    useEffect(() => {
        if (!isAuthenticated) return;
        const interval = setInterval(() => {
            getAllTeamAssessmentResults().then(setCompletedResults);
        }, 30000);
        return () => clearInterval(interval);
    }, [isAuthenticated]);

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!isAdminEmail(email)) {
            setError('⚠️ This email is not authorized for admin access.');
            return;
        }
        setIsLoading(true);
        try {
            const data = await sendAdminOTP(email);
            setOtpData({ hash: data.hash, timestamp: data.timestamp });
            setLoginStep('otp');
            setCountdown(300);
            setCanResend(false);
            setTimeout(() => otpInputsRef.current[0]?.focus(), 300);
        } catch (err: unknown) {
            setError((err as Error).message || 'Failed to send security key.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOtpChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);
        if (value && index < 5) otpInputsRef.current[index + 1]?.focus();
        // Auto-submit when all digits entered
        if (newOtp.every(d => d) && newOtp.join('').length === 6) {
            handleVerifyOTP(newOtp.join(''));
        }
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpInputsRef.current[index - 1]?.focus();
        }
    };

    const handleVerifyOTP = async (otpCode?: string) => {
        const code = otpCode || otp.join('');
        if (code.length !== 6 || !otpData) return;
        setError('');
        setIsLoading(true);
        try {
            await verifyAdminOTP(code, otpData.hash, otpData.timestamp);
            setLoginStep('success');
            setTimeout(() => setIsAuthenticated(true), 1500);
        } catch (err: unknown) {
            setError((err as Error).message || 'Invalid security key.');
            setOtp(['', '', '', '', '', '']);
            otpInputsRef.current[0]?.focus();
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendOTP = async () => {
        setOtp(['', '', '', '', '', '']);
        setError('');
        await handleSendOTP({ preventDefault: () => { } } as React.FormEvent);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getTeamMemberName = (username: string) => {
        const member = TEAM_CREDENTIALS.find(m => m.username === username);
        return member?.name || username;
    };

    const handleLogout = () => {
        adminLogout();
        setIsAuthenticated(false);
        setLoginStep('email');
        setEmail('');
        setOtp(['', '', '', '', '', '']);
        setOtpData(null);
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen relative flex items-center justify-center overflow-hidden" style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
                {/* Full-screen Royal Background */}
                <img src="/admin-bg.png" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-emerald-950/30 to-black/50" />

                {/* Floating gold particles effect */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className={`absolute w-1.5 h-1.5 rounded-full ${i % 3 === 0 ? 'bg-emerald-400/30' : i % 3 === 1 ? 'bg-teal-300/25' : 'bg-amber-400/20'}`}
                            style={{ left: `${10 + i * 11}%`, top: `${15 + (i % 4) * 20}%` }}
                            animate={{ y: [0, -40, 0], opacity: [0.15, 0.5, 0.15], scale: [0.8, 1.2, 0.8] }}
                            transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                        />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {loginStep === 'email' && (
                        <motion.div key="email-step"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="relative z-10 w-full max-w-[420px] mx-4"
                        >
                            {/* Card */}
                            <div className="bg-[#0a1a14]/80 backdrop-blur-2xl rounded-2xl border border-emerald-500/10 p-10 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
                                {/* Personal Header */}
                                <div className="text-center mb-8">
                                    <motion.div
                                        initial={{ scale: 0, rotate: -15 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: 'spring', delay: 0.2, stiffness: 150 }}
                                        className="w-16 h-16 mx-auto mb-5 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-gradient-to-br from-emerald-500/10 to-teal-900/10"
                                    >
                                        <span className="text-3xl">🌿</span>
                                    </motion.div>
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                                        <p className="text-emerald-400/60 text-[10px] font-semibold uppercase tracking-[0.3em] mb-2">Admin's Dashboard</p>
                                        <h1 className="text-[26px] font-bold text-white mb-1 leading-tight">Admin Dashboard</h1>
                                        <p className="text-gray-500 text-[13px]">Sattva Student-Led Movement</p>
                                    </motion.div>
                                </div>

                                {/* Divider */}
                                <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent mb-7" />

                                <form onSubmit={handleSendOTP} className="space-y-5">
                                    <div>
                                        <label className="block text-[12px] text-gray-500 mb-1.5 font-medium uppercase tracking-wider">Verify Identity</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                                            placeholder="Enter your email address"
                                            autoFocus
                                            className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-lg text-white text-[15px] placeholder-gray-600 focus:outline-none focus:border-emerald-500/30 transition-all duration-200"
                                        />
                                    </div>

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-red-400 text-[13px] bg-red-500/[0.05] border border-red-500/10 rounded-lg px-3 py-2.5 flex items-center gap-2"
                                        >
                                            <span className="material-icons text-sm">error_outline</span>
                                            {error}
                                        </motion.div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isLoading || !email}
                                        className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold text-[14px] rounded-lg hover:from-emerald-500 hover:to-teal-400 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10"
                                    >
                                        {isLoading ? (
                                            <><span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> Sending...</>
                                        ) : (
                                            <><span className="material-icons text-[18px]">vpn_key</span> Send Security Key</>
                                        )}
                                    </button>
                                </form>

                                <p className="text-gray-600 text-[11px] mt-6 text-center">
                                    A one-time key will be sent to the registered email
                                </p>
                            </div>

                            {/* Bottom branding */}
                            <p className="text-center text-gray-600 text-[11px] mt-6">Sattva Student-Led Movement · Admin Dashboard</p>
                        </motion.div>
                    )}

                    {loginStep === 'otp' && (
                        <motion.div key="otp-step"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="relative z-10 w-full max-w-[420px] mx-4"
                        >
                            <div className="bg-[#0a1a14]/80 backdrop-blur-2xl rounded-2xl border border-emerald-500/10 p-10 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
                                <button
                                    onClick={() => { setLoginStep('email'); setError(''); setOtp(['', '', '', '', '', '']); }}
                                    className="flex items-center gap-1 text-gray-500 hover:text-emerald-400 text-[13px] mb-6 transition-colors"
                                >
                                    <span className="material-icons text-[16px]">arrow_back</span> Back
                                </button>

                                <div className="text-center mb-7">
                                    <div className="w-14 h-14 mx-auto mb-4 rounded-full border-2 border-emerald-500/20 flex items-center justify-center bg-emerald-500/5">
                                        <span className="material-icons text-2xl text-emerald-400">mail_lock</span>
                                    </div>
                                    <h1 className="text-[22px] font-bold text-white mb-1">Enter Security Key</h1>
                                    <p className="text-gray-500 text-[13px]">Sent to <span className="text-emerald-400/80">{ADMIN_EMAIL}</span></p>
                                </div>

                                <div className="flex gap-2 mb-5 justify-center">
                                    {otp.map((digit, i) => (
                                        <input
                                            key={i}
                                            ref={(el) => { otpInputsRef.current[i] = el; }}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(i, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(i, e)}
                                            className="w-[50px] h-[56px] text-center text-xl font-bold text-emerald-400 bg-white/[0.03] border border-white/[0.08] rounded-lg focus:outline-none focus:border-emerald-500/40 focus:bg-emerald-500/[0.03] transition-all duration-200"
                                        />
                                    ))}
                                </div>

                                <div className="flex items-center justify-between mb-5 text-[12px]">
                                    <span className="text-gray-600">
                                        Expires in <span className={`font-mono ${countdown <= 60 ? 'text-red-400' : 'text-emerald-400/70'}`}>{formatTime(countdown)}</span>
                                    </span>
                                    <button onClick={handleResendOTP} disabled={!canResend && countdown > 0}
                                        className="text-emerald-500/60 hover:text-emerald-400 transition-colors disabled:text-gray-700 disabled:cursor-not-allowed">
                                        Resend
                                    </button>
                                </div>

                                {error && (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, -5, 5, -5, 0] }} transition={{ x: { duration: 0.35 } }}
                                        className="text-red-400 text-[13px] bg-red-500/[0.05] border border-red-500/10 rounded-lg px-3 py-2.5 mb-4 flex items-center gap-2">
                                        <span className="material-icons text-sm">error_outline</span> {error}
                                    </motion.div>
                                )}

                                <button onClick={() => handleVerifyOTP()} disabled={isLoading || otp.join('').length !== 6}
                                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold text-[14px] rounded-lg hover:from-emerald-500 hover:to-teal-400 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10">
                                    {isLoading ? (
                                        <><span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> Verifying...</>
                                    ) : (
                                        <><span className="material-icons text-[18px]">verified_user</span> Verify & Enter</>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {loginStep === 'success' && (
                        <motion.div key="success-step"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative z-10 text-center"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', delay: 0.15, stiffness: 150 }}
                                className="w-20 h-20 mx-auto mb-5 rounded-full border-2 border-emerald-500/30 flex items-center justify-center bg-emerald-500/5"
                            >
                                <span className="text-4xl">🌿</span>
                            </motion.div>
                            <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                                className="text-2xl font-bold text-white mb-1">Welcome, Admin</motion.h2>
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                                className="text-emerald-400/60 text-sm">Entering your command center...</motion.p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white">
            {/* Header */}
            <header className="bg-gray-900/80 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                            <span className="material-icons text-white">admin_panel_settings</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">Admin Dashboard</h1>
                            <p className="text-xs text-gray-400">Team Assessment Monitoring</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 rounded-full">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-green-400 text-sm">{activeSessions.length} Active</span>
                        </div>
                        <a
                            href="/nimhans-proposal.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:opacity-90 transition-all text-sm font-medium"
                        >
                            <span className="material-icons text-sm">mail</span>
                            NIMHANS Proposal
                        </a>
                        <a
                            href="/document-generator"
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-teal-600 text-white rounded-lg hover:opacity-90 transition-all text-sm font-medium"
                        >
                            <span className="material-icons text-sm">description</span>
                            Document Generator
                        </a>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => setActiveTab('live')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'live'
                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                            : 'bg-white/10 text-gray-400 hover:bg-white/20'
                            }`}
                    >
                        <span className="material-icons align-middle mr-2 text-lg">visibility</span>
                        Live Tracking ({activeSessions.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('completed')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'completed'
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                            : 'bg-white/10 text-gray-400 hover:bg-white/20'
                            }`}
                    >
                        <span className="material-icons align-middle mr-2 text-lg">check_circle</span>
                        Completed ({completedResults.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('appointments')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${activeTab === 'appointments'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                            : 'bg-white/10 text-gray-400 hover:bg-white/20'
                            }`}
                    >
                        <span className="material-icons align-middle mr-2 text-lg">badge</span>
                        Appointment Orders ({TEAM_APPOINTMENTS.length})
                    </button>
                </div>

                {/* Firebase Error Banner */}
                {firebaseError && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 bg-amber-500/20 border border-amber-500/30 rounded-xl"
                    >
                        <div className="flex items-start gap-3">
                            <span className="material-icons text-amber-400">warning</span>
                            <div>
                                <h4 className="font-semibold text-amber-300 mb-1">Real-time Tracking Unavailable</h4>
                                <p className="text-sm text-amber-200/80 mb-2">{firebaseError}</p>
                                <div className="text-xs text-amber-200/60 space-y-1">
                                    <p>To fix this, go to Firebase Console → Realtime Database → Rules and set:</p>
                                    <pre className="bg-black/30 p-2 rounded mt-1 overflow-x-auto">{`{
  "rules": {
    "team_assessment_presence": {
      ".read": true,
      ".write": true
    }
  }
}`}</pre>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                <AnimatePresence mode="wait">
                    {activeTab === 'live' ? (
                        <motion.div
                            key="live"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            {activeSessions.length === 0 ? (
                                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-12 text-center">
                                    <span className="material-icons text-6xl text-gray-600 mb-4">hourglass_empty</span>
                                    <h3 className="text-xl font-semibold text-gray-400 mb-2">No Active Sessions</h3>
                                    <p className="text-gray-500">Waiting for team members to start their assessments...</p>
                                </div>
                            ) : (
                                <div className="grid gap-4">
                                    {activeSessions.map((session) => (
                                        <motion.div
                                            key={session.username}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6"
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center">
                                                        <span className="text-white font-bold text-lg">
                                                            {getTeamMemberName(session.username).charAt(0)}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-white">
                                                            {getTeamMemberName(session.username)}
                                                        </h3>
                                                        <p className="text-sm text-gray-400">@{session.username}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    {session.webcamEnabled ? (
                                                        <span className="flex items-center gap-1 px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm">
                                                            <span className="material-icons text-sm">videocam</span>
                                                            Webcam On
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center gap-1 px-3 py-1 bg-gray-500/20 rounded-full text-gray-400 text-sm">
                                                            <span className="material-icons text-sm">videocam_off</span>
                                                            No Webcam
                                                        </span>
                                                    )}
                                                    {session.tabViolations > 0 && (
                                                        <span className="flex items-center gap-1 px-3 py-1 bg-red-500/20 rounded-full text-red-400 text-sm animate-pulse">
                                                            <span className="material-icons text-sm">warning</span>
                                                            {session.tabViolations} Violation{session.tabViolations > 1 ? 's' : ''}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Progress Bar */}
                                            <div className="mb-4">
                                                <div className="flex justify-between text-sm mb-2">
                                                    <span className="text-gray-400">
                                                        Question {session.currentQuestion} of {session.totalQuestions}
                                                    </span>
                                                    <span className={`font-mono ${session.timeRemaining <= 300 ? 'text-red-400' : 'text-gray-400'}`}>
                                                        {formatTime(session.timeRemaining)} remaining
                                                    </span>
                                                </div>
                                                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                                                    <motion.div
                                                        className="h-full bg-gradient-to-r from-primary to-teal-500"
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(session.currentQuestion / session.totalQuestions) * 100}%` }}
                                                        transition={{ duration: 0.5 }}
                                                    />
                                                </div>
                                            </div>

                                            {/* Stats */}
                                            <div className="flex gap-4 text-sm text-gray-400">
                                                <span>
                                                    Started: {new Date(session.startedAt).toLocaleTimeString()}
                                                </span>
                                                <span>•</span>
                                                <span>
                                                    Progress: {Math.round((session.currentQuestion / session.totalQuestions) * 100)}%
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    ) : activeTab === 'completed' ? (
                        <motion.div
                            key="completed"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            {completedResults.length === 0 ? (
                                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-12 text-center">
                                    <span className="material-icons text-6xl text-gray-600 mb-4">assignment</span>
                                    <h3 className="text-xl font-semibold text-gray-400 mb-2">No Completed Assessments</h3>
                                    <p className="text-gray-500">Results will appear here once team members complete their tests.</p>
                                </div>
                            ) : (
                                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-white/10">
                                                <th className="text-left p-4 text-gray-400 font-medium">Team Member</th>
                                                <th className="text-center p-4 text-gray-400 font-medium">Score</th>
                                                <th className="text-center p-4 text-gray-400 font-medium">Section Scores</th>
                                                <th className="text-center p-4 text-gray-400 font-medium">Role</th>
                                                <th className="text-center p-4 text-gray-400 font-medium">Time</th>
                                                <th className="text-center p-4 text-gray-400 font-medium">Violations</th>
                                                <th className="text-center p-4 text-gray-400 font-medium">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {completedResults.map((result) => (
                                                <tr key={result.id} className="border-b border-white/5 hover:bg-white/5">
                                                    <td className="p-4">
                                                        <div>
                                                            <p className="font-semibold text-white">{getTeamMemberName(result.username)}</p>
                                                            <p className="text-sm text-gray-400">@{result.username}</p>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        <span className={`text-2xl font-bold ${result.totalScore >= 20 ? 'text-green-400' :
                                                            result.totalScore >= 15 ? 'text-yellow-400' : 'text-red-400'
                                                            }`}>
                                                            {result.totalScore}/25
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        <div className="flex justify-center gap-2">
                                                            <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">A:{result.scores.A}</span>
                                                            <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">B:{result.scores.B}</span>
                                                            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">C:{result.scores.C}</span>
                                                            <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded text-xs">D:{result.scores.D}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                                                            {result.roleAllocation.role}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-center text-gray-300">
                                                        {formatTime(result.timeSpentSeconds)}
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        {result.tabViolations > 0 ? (
                                                            <span className="text-red-400">{result.tabViolations}</span>
                                                        ) : (
                                                            <span className="text-green-400">0</span>
                                                        )}
                                                    </td>
                                                    <td className="p-4 text-center">
                                                        {result.wasTerminated ? (
                                                            <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                                                                Terminated
                                                            </span>
                                                        ) : (
                                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                                                                Completed
                                                            </span>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </motion.div>
                    ) : activeTab === 'appointments' ? (
                        <motion.div
                            key="appointments"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
                                <div className="p-6 border-b border-white/10">
                                    <h2 className="text-xl font-bold text-white flex items-center gap-3">
                                        <span className="material-icons text-amber-500">badge</span>
                                        Team Appointment Orders
                                    </h2>
                                    <p className="text-gray-400 text-sm mt-1">Official appointment records for Sattva Student-Led Movement team members</p>
                                </div>
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-white/10 bg-white/5">
                                            <th className="text-left p-4 text-gray-400 font-medium">Order</th>
                                            <th className="text-left p-4 text-gray-400 font-medium">Name</th>
                                            <th className="text-left p-4 text-gray-400 font-medium">Role/Designation</th>
                                            <th className="text-center p-4 text-gray-400 font-medium">Appointment Date</th>
                                            <th className="text-center p-4 text-gray-400 font-medium">Status</th>
                                            <th className="text-center p-4 text-gray-400 font-medium">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {TEAM_APPOINTMENTS.map((member) => (
                                            <tr key={member.order} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                <td className="p-4">
                                                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold">
                                                        {member.order}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <p className="font-semibold text-white">{member.name}</p>
                                                    <p className="text-xs text-gray-500">{member.orderNumber}</p>
                                                </td>
                                                <td className="p-4">
                                                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                                                        {member.role}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-center text-gray-300">
                                                    {new Date(member.appointmentDate).toLocaleDateString('en-IN', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </td>
                                                <td className="p-4 text-center">
                                                    <span className={`px-3 py-1 rounded-full text-sm ${member.status === 'Active'
                                                        ? 'bg-green-500/20 text-green-400'
                                                        : 'bg-gray-500/20 text-gray-400'
                                                        }`}>
                                                        {member.status}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-center">
                                                    <button
                                                        onClick={() => generateAppointmentOrder(member)}
                                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg hover:from-amber-600 hover:to-orange-700 transition-all text-sm font-medium mx-auto"
                                                    >
                                                        <span className="material-icons text-sm">download</span>
                                                        Download
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>
    );
}
