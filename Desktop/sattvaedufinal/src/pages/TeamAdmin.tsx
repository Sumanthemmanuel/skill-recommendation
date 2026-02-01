import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { subscribeToActiveSessions, type ActiveSession } from '../lib/teamPresenceService';
import { getAllTeamAssessmentResults, type TeamAssessmentResult } from '../lib/teamAssessmentService';
import { TEAM_CREDENTIALS } from '../lib/teamCredentials';

const ADMIN_PASSWORD = 'SattvaAdmin@2026';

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

    const currentDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Appointment Order - ${member.name}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Times+New+Roman&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Times New Roman', Times, serif;
            font-size: 14px;
            line-height: 1.6;
            color: #000;
            background: #fff;
            padding: 20mm;
        }
        
        .document {
            max-width: 210mm;
            margin: 0 auto;
            background: #fff;
            border: 3px double #1a365d;
            padding: 15mm;
            position: relative;
        }
        
        .document::before {
            content: '';
            position: absolute;
            top: 5mm;
            left: 5mm;
            right: 5mm;
            bottom: 5mm;
            border: 1px solid #1a365d;
            pointer-events: none;
        }
        
        .header {
            text-align: center;
            border-bottom: 2px solid #1a365d;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        
        .header-title {
            font-size: 24px;
            font-weight: bold;
            color: #1a365d;
            letter-spacing: 3px;
            margin-bottom: 5px;
        }
        
        .header-subtitle {
            font-size: 14px;
            color: #2d3748;
            margin-bottom: 3px;
        }
        
        .header-tagline {
            font-size: 12px;
            font-style: italic;
            color: #4a5568;
        }
        
        .order-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            font-size: 13px;
        }
        
        .order-number {
            font-weight: bold;
        }
        
        .document-title {
            text-align: center;
            font-size: 20px;
            font-weight: bold;
            text-decoration: underline;
            margin: 25px 0;
            color: #1a365d;
            letter-spacing: 2px;
        }
        
        .content {
            text-align: justify;
            margin-bottom: 20px;
        }
        
        .content p {
            margin-bottom: 15px;
            text-indent: 40px;
        }
        
        .appointee-details {
            background: #f7fafc;
            border: 1px solid #e2e8f0;
            padding: 15px;
            margin: 20px 0;
        }
        
        .detail-row {
            display: flex;
            margin-bottom: 8px;
        }
        
        .detail-label {
            font-weight: bold;
            width: 200px;
            color: #2d3748;
        }
        
        .detail-value {
            flex: 1;
        }
        
        .duties-section {
            margin: 20px 0;
        }
        
        .duties-title {
            font-weight: bold;
            margin-bottom: 10px;
            text-decoration: underline;
        }
        
        .duties-list {
            list-style-type: lower-roman;
            margin-left: 40px;
        }
        
        .duties-list li {
            margin-bottom: 5px;
        }
        
        .terms-section {
            margin: 20px 0;
            font-size: 13px;
        }
        
        .terms-title {
            font-weight: bold;
            margin-bottom: 10px;
        }
        
        .terms-list {
            list-style-type: decimal;
            margin-left: 20px;
        }
        
        .terms-list li {
            margin-bottom: 5px;
        }
        
        .signature-section {
            margin-top: 40px;
            display: flex;
            justify-content: space-between;
        }
        
        .signature-block {
            text-align: center;
            width: 200px;
        }
        
        .signature-line {
            border-top: 1px solid #000;
            margin-top: 50px;
            padding-top: 5px;
        }
        
        .signature-name {
            font-weight: bold;
        }
        
        .signature-title {
            font-size: 12px;
            color: #4a5568;
        }
        
        .seal-placeholder {
            text-align: center;
            margin: 30px 0;
            padding: 20px;
            border: 1px dashed #a0aec0;
            color: #718096;
            font-size: 12px;
        }
        
        .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 11px;
            color: #718096;
            border-top: 1px solid #e2e8f0;
            padding-top: 15px;
        }
        
        .confidential {
            text-align: center;
            color: #c53030;
            font-weight: bold;
            font-size: 12px;
            margin-bottom: 10px;
        }
        
        @media print {
            body {
                padding: 0;
            }
            .document {
                border: none;
                padding: 10mm;
            }
            .document::before {
                border: 2px solid #1a365d;
            }
        }
    </style>
</head>
<body>
    <div class="document">
        <div class="confidential">— OFFICIAL DOCUMENT —</div>
        
        <div class="header">
            <div class="header-title">SATTVA WELLNESS FOUNDATION</div>
            <div class="header-subtitle">Student Mental Health Alliance (SMHA)</div>
            <div class="header-subtitle">Registered under Section 8 of the Companies Act, 2013</div>
            <div class="header-tagline">"Nurturing Minds, Building Futures"</div>
        </div>
        
        <div class="order-info">
            <div>
                <div class="order-number">Order No.: ${member.orderNumber}</div>
                <div>File No.: SATTVA/HR/2024</div>
            </div>
            <div style="text-align: right;">
                <div>Date: ${formattedDate}</div>
                <div>Place: Karnataka, India</div>
            </div>
        </div>
        
        <div class="document-title">APPOINTMENT ORDER</div>
        
        <div class="content">
            <p>
                In exercise of the powers conferred under the Constitution and Bylaws of Sattva Wellness Foundation, 
                and in accordance with the resolutions passed by the Board of Directors, the following appointment 
                is hereby made with immediate effect.
            </p>
        </div>
        
        <div class="appointee-details">
            <div class="detail-row">
                <span class="detail-label">Name of Appointee:</span>
                <span class="detail-value"><strong>${member.name}</strong></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">S/o or D/o:</span>
                <span class="detail-value">${member.fatherName}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Designation:</span>
                <span class="detail-value"><strong>${member.role}</strong></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Department:</span>
                <span class="detail-value">${member.department}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Appointment Order No.:</span>
                <span class="detail-value">${member.order}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date of Appointment:</span>
                <span class="detail-value">${formattedDate}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Status:</span>
                <span class="detail-value">${member.status}</span>
            </div>
        </div>
        
        <div class="duties-section">
            <div class="duties-title">Principal Duties and Responsibilities:</div>
            <ol class="duties-list">
                ${member.duties.map(duty => `<li>${duty}</li>`).join('')}
            </ol>
        </div>
        
        <div class="terms-section">
            <div class="terms-title">Terms and Conditions:</div>
            <ol class="terms-list">
                <li>This appointment is made in accordance with the organizational policies of Sattva Wellness Foundation.</li>
                <li>The appointee shall discharge duties with integrity, dedication, and in the best interest of student mental health.</li>
                <li>The appointee shall adhere to the Code of Conduct and Ethics as prescribed by the organization.</li>
                <li>This appointment is voluntary and in service of the Foundation's mission to support student mental wellness.</li>
                <li>The appointee shall maintain confidentiality of all sensitive information accessed during service.</li>
                <li>This order is subject to the provisions of applicable laws of the Government of India.</li>
            </ol>
        </div>
        
        <div class="content">
            <p>
                The appointee is expected to assume charge with effect from the date of this order and 
                shall report to the Board of Directors. This appointment order is issued with the authority 
                of the Founding Board and carries the full backing of the organization.
            </p>
        </div>
        
        <div class="seal-placeholder">
            [ OFFICIAL SEAL ]
        </div>
        
        <div class="signature-section">
            <div class="signature-block">
                <div class="signature-line">
                    <div class="signature-name">${member.name}</div>
                    <div class="signature-title">Appointee's Signature</div>
                </div>
            </div>
            <div class="signature-block">
                <div class="signature-line">
                    <div class="signature-name">For Sattva Wellness Foundation</div>
                    <div class="signature-title">Authorized Signatory</div>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p>This is a computer-generated document. Valid without physical signature when digitally authenticated.</p>
            <p>Document Generated: ${currentDate} | Sattva Wellness Foundation</p>
            <p>Website: www.smha.co.in | Email: contact@smha.co.in</p>
        </div>
    </div>
    
    <script>
        window.onload = function() {
            window.print();
        };
    </script>
</body>
</html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
        printWindow.document.write(htmlContent);
        printWindow.document.close();
    }
};


export default function TeamAdmin() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [firebaseError, setFirebaseError] = useState<string | null>(null);
    const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([]);
    const [completedResults, setCompletedResults] = useState<(TeamAssessmentResult & { id: string })[]>([]);
    const [activeTab, setActiveTab] = useState<'live' | 'completed' | 'appointments'>('live');

    // Subscribe to active sessions
    useEffect(() => {
        if (!isAuthenticated) return;

        const unsubscribe = subscribeToActiveSessions(
            (sessions) => {
                setActiveSessions(sessions);
                setFirebaseError(null); // Clear error on success
            },
            (error) => {
                // Handle Firebase permission errors
                if (error.message.includes('permission_denied') || error.message.includes('PERMISSION_DENIED')) {
                    setFirebaseError('Firebase permissions not configured. Please update Realtime Database Rules in Firebase Console.');
                } else {
                    setFirebaseError(`Firebase error: ${error.message}`);
                }
            }
        );

        // Load completed results
        getAllTeamAssessmentResults().then(setCompletedResults).catch((err) => {
            console.error('Error loading completed results:', err);
        });

        return () => {
            if (unsubscribe) unsubscribe();
        };
    }, [isAuthenticated]);

    // Refresh completed results periodically
    useEffect(() => {
        if (!isAuthenticated) return;

        const interval = setInterval(() => {
            getAllTeamAssessmentResults().then(setCompletedResults);
        }, 30000); // Refresh every 30 seconds

        return () => clearInterval(interval);
    }, [isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Invalid password');
        }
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

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
                >
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                            <span className="material-icons text-3xl text-white">admin_panel_settings</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Admin Dashboard</h1>
                        <p className="text-gray-400 text-sm">Enter admin password to access</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        {error && (
                            <p className="text-red-400 text-sm text-center">{error}</p>
                        )}
                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all"
                        >
                            Access Dashboard
                        </button>
                    </form>
                </motion.div>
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
                            href="/document-generator"
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-teal-600 text-white rounded-lg hover:opacity-90 transition-all text-sm font-medium"
                        >
                            <span className="material-icons text-sm">description</span>
                            Document Generator
                        </a>
                        <button
                            onClick={() => setIsAuthenticated(false)}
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
                                    <p className="text-gray-400 text-sm mt-1">Official appointment records for Sattva Wellness Foundation team members</p>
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
