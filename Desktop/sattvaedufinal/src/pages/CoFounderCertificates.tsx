import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CO_FOUNDERS = [
    { name: 'Sumanth Emmanuel', role: 'Founder & Captain', leadership: 'Demonstrates visionary leadership with exceptional strategic thinking and empathetic communication. Leads with integrity and passion, inspiring the entire team through unwavering dedication to mental health advocacy and student welfare.' },
    { name: 'Doddana Gouda Bavital', role: 'Co-Founder & Club and Content Head', leadership: 'Exhibits creative leadership with outstanding organizational and management skills. Excels in building student communities, developing content strategy, and fostering meaningful connections within campus networks.' },
    { name: 'Sumant Nilavani', role: 'Co-Founder & Research Head', leadership: 'Displays analytical leadership with strong research acumen and evidence-based approach. Ensures all initiatives are grounded in scientific methodology, data analysis, and current best practices in mental health.' },
    { name: 'Sunilkumar S Danawade', role: 'Co-Founder & Legal Head', leadership: 'Shows detail-oriented leadership with expertise in compliance and governance. Ensures organizational integrity through meticulous attention to legal frameworks, ethical standards, and regulatory requirements.' },
    { name: 'Rajkumar', role: 'Co-Founder & Cultural and Outreach Head', leadership: 'Embodies inclusive leadership with exceptional interpersonal and communication skills. Bridges cultural understanding and drives outreach programs with sensitivity, creativity, and passion for community engagement.' },
];

const APPOINTMENT_DATE = '2025-11-02';
const ADMIN_PASSWORD = 'SattvaAdmin@2026';

const formatDate = (date: string) => {
    const d = new Date(date);
    const day = d.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : day === 2 || day === 22 ? 'nd' : day === 3 || day === 23 ? 'rd' : 'th';
    return `${day}${suffix} ${d.toLocaleString('en-US', { month: 'long' })}, ${d.getFullYear()}`;
};

const generateRefNumber = (name: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    return `SATTVA/CERT/2026/COF-${initials}`;
};

export default function CoFounderCertificates() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [selectedFounder, setSelectedFounder] = useState<number | null>(null);
    const previewRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const chatbot = document.querySelector('.sattva-chatbot') as HTMLElement;
        if (chatbot) chatbot.style.display = 'none';
        return () => { if (chatbot) chatbot.style.display = ''; };
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) { setIsAuthenticated(true); setError(''); }
        else { setError('Invalid password'); }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
                <style>{`.sattva-chatbot { display: none !important; }`}</style>
                <div className="bg-gray-800 rounded-xl p-8 max-w-md w-full border border-gray-700">
                    <div className="text-center mb-6">
                        <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-teal-600 flex items-center justify-center">
                            <span className="material-icons text-2xl text-white">badge</span>
                        </div>
                        <h1 className="text-xl font-bold text-white mb-1">Co-Founder Certificates</h1>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter admin password" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400" />
                        {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                        <button type="submit" className="w-full py-3 bg-teal-600 text-white font-semibold rounded-lg">Access</button>
                    </form>
                    <div className="mt-6 text-center"><Link to="/team-admin" className="text-gray-400 text-sm">← Back</Link></div>
                </div>
            </div>
        );
    }

    if (selectedFounder === null) {
        return (
            <div className="min-h-screen bg-gray-900 text-white py-8 px-4">
                <style>{`.sattva-chatbot { display: none !important; }`}</style>
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-2xl font-bold">Co-Founder Certificates</h1>
                        <button onClick={() => setIsAuthenticated(false)} className="px-4 py-2 bg-gray-700 rounded-lg text-sm">Logout</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CO_FOUNDERS.map((founder, index) => (
                            <button key={founder.name} onClick={() => setSelectedFounder(index)} className="p-5 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500 text-left">
                                <div className="font-semibold text-white">{founder.name}</div>
                                <div className="text-sm text-gray-400">{founder.role}</div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    const founder = CO_FOUNDERS[selectedFounder];
    const refNumber = generateRefNumber(founder.name);

    return (
        <div style={{ minHeight: '100vh', background: '#d1d5db', padding: '12px' }}>
            <style>{`
                .sattva-chatbot { display: none !important; }
                @media print { 
                    @page { size: A4; margin: 0; } 
                    body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    .no-print { display: none !important; }
                }
            `}</style>

            <div className="no-print" style={{ maxWidth: '210mm', margin: '0 auto 10px', display: 'flex', justifyContent: 'space-between' }}>
                <button onClick={() => setSelectedFounder(null)} style={{ padding: '8px 16px', background: '#4b5563', color: '#fff', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '14px' }}>← Back</button>
                <button onClick={() => window.print()} style={{ padding: '8px 20px', background: '#0d9488', color: '#fff', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>Download PDF</button>
            </div>

            <div ref={previewRef} style={{ width: '210mm', height: '297mm', margin: '0 auto', background: '#fff', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>

                {/* Header - 18px padding */}
                <div style={{ background: 'linear-gradient(135deg, #1a5f56 0%, #2a8a7d 50%, #1a5f56 100%)', padding: '18px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '3px solid rgba(255,255,255,0.4)', overflow: 'hidden', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                            <img src="/logo.png" alt="Sattva" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ color: '#fff' }}>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Sattva</div>
                            <div style={{ fontSize: '10px', opacity: 0.9, letterSpacing: '0.3px' }}>Mental Health & Wellness Initiative</div>
                        </div>
                    </div>
                    <div style={{ color: '#fff', fontSize: '9px', textAlign: 'right', lineHeight: 1.6, opacity: 0.95 }}>
                        <div>✉ contact@smha.co.in</div>
                        <div>🌐 www.smha.co.in</div>
                        <div>📍 Belagavi, Karnataka, India</div>
                    </div>
                </div>

                {/* Content Area - flex: 1 to take remaining space */}
                <div style={{ flex: 1, padding: '24px 40px 18px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                    {/* Title */}
                    <div style={{ textAlign: 'center', marginBottom: '22px', flexShrink: 0 }}>
                        <h1 style={{ fontSize: '26px', fontWeight: 'bold', color: '#1a5f56', margin: '0 0 6px', letterSpacing: '2px', textTransform: 'uppercase' }}>Certificate of Appointment</h1>
                        <div style={{ width: '100px', height: '3px', background: 'linear-gradient(to right, #1a5f56, #2a8a7d, #1a5f56)', margin: '0 auto', borderRadius: '2px' }} />
                    </div>

                    {/* Reference & Date Row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '18px', fontSize: '11px', paddingBottom: '10px', borderBottom: '1px solid #e5e7eb', flexShrink: 0 }}>
                        <div><span style={{ color: '#6b7280' }}>Reference No: </span><span style={{ fontWeight: 'bold', color: '#1f2937', fontFamily: 'monospace' }}>{refNumber}</span></div>
                        <div><span style={{ color: '#6b7280' }}>Date of Issue: </span><span style={{ fontWeight: 'bold', color: '#1f2937' }}>{formatDate(new Date().toISOString())}</span></div>
                    </div>

                    {/* Salutation */}
                    <p style={{ fontSize: '12px', color: '#374151', margin: '0 0 14px', flexShrink: 0 }}>To Whom It May Concern,</p>

                    {/* Main Content Box */}
                    <div style={{ background: 'linear-gradient(to right, #f0fdf9, #f8fafb)', borderLeft: '4px solid #1a5f56', padding: '14px 18px', marginBottom: '14px', borderRadius: '0 6px 6px 0', flexShrink: 0 }}>
                        <p style={{ fontSize: '12px', color: '#1f2937', lineHeight: 1.6, margin: 0 }}>
                            This is to officially certify that <strong style={{ color: '#1a5f56', fontSize: '14px' }}>{founder.name}</strong>, the <strong style={{ color: '#1a5f56' }}>{founder.role}</strong> of <strong>Sattva - Mental Health & Wellness Initiative</strong>, has been duly appointed to this esteemed position within the organization.
                        </p>
                    </div>

                    {/* Appointment Date */}
                    <p style={{ fontSize: '12px', color: '#374151', lineHeight: 1.6, margin: '0 0 12px', flexShrink: 0 }}>
                        The appointment commenced on <strong style={{ color: '#1a5f56' }}>{formatDate(APPOINTMENT_DATE)}</strong> and remains in effect until further notice from the organization.
                    </p>

                    {/* Leadership */}
                    <div style={{ background: '#eef7f6', border: '1px solid #c6e4e1', borderRadius: '6px', padding: '12px 16px', marginBottom: '12px', flexShrink: 0 }}>
                        <div style={{ fontSize: '9px', fontWeight: 700, color: '#1a5f56', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '1px' }}>Leadership Qualities & Competencies</div>
                        <p style={{ fontSize: '11px', color: '#374151', lineHeight: 1.5, fontStyle: 'italic', margin: 0 }}>{founder.leadership}</p>
                    </div>

                    {/* Authorization */}
                    <p style={{ fontSize: '11px', color: '#374151', lineHeight: 1.6, margin: '0 0 10px', flexShrink: 0 }}>
                        In this capacity, {founder.name.split(' ')[0]} is authorized to represent Sattva in all official matters, participate in strategic decision-making processes, and undertake responsibilities aligned with the organization's mission of promoting mental health awareness and wellness among students across educational institutions.
                    </p>

                    <p style={{ fontSize: '11px', color: '#374151', lineHeight: 1.6, margin: '0 0 14px', flexShrink: 0 }}>
                        This certificate is issued for all official and administrative purposes. The information contained herein is true, accurate, and verifiable through our official channels.
                    </p>

                    {/* Seal */}
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 14px', flexShrink: 0 }}>
                        <div style={{ width: '70px', height: '70px', borderRadius: '50%', border: '3px solid #1a5f56', background: 'linear-gradient(135deg, #f0fdf9, #fff)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 4px 12px rgba(26,95,86,0.2)' }}>
                            <div style={{ position: 'absolute', width: '58px', height: '58px', borderRadius: '50%', border: '1.5px dashed #2a8a7d' }} />
                            <div style={{ position: 'absolute', top: '7px', fontSize: '5px', fontWeight: 'bold', color: '#1a5f56', letterSpacing: '0.5px' }}>★ OFFICIAL SEAL ★</div>
                            <img src="/logo.png" alt="Seal" style={{ width: '30px', height: '30px', borderRadius: '50%' }} />
                            <div style={{ position: 'absolute', bottom: '7px', fontSize: '5px', fontWeight: 600, color: '#1a5f56' }}>EST. 2025</div>
                        </div>
                    </div>

                    {/* Signatories Label */}
                    <div style={{ textAlign: 'center', fontSize: '10px', fontWeight: 700, color: '#1a5f56', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', flexShrink: 0 }}>Authorized Signatories</div>

                    {/* Signatories Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', paddingTop: '10px', borderTop: '1px solid #e5e7eb', flexShrink: 0 }}>
                        {CO_FOUNDERS.map((f) => (
                            <div key={f.name} style={{ textAlign: 'center' }}>
                                <div style={{ height: '22px', borderBottom: '2px solid #1a5f56', marginBottom: '4px' }} />
                                <div style={{ fontSize: '8px', fontWeight: 'bold', color: '#1f2937', marginBottom: '2px' }}>{f.name}</div>
                                <div style={{ fontSize: '6px', color: '#6b7280' }}>{f.role.replace('Co-Founder & ', '')}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Verification Section - flexShrink: 0 */}
                <div style={{ background: 'linear-gradient(to right, #e6f4f2, #f0f7f6, #e6f4f2)', padding: '12px 36px', borderTop: '2px solid #c6e4e1', flexShrink: 0 }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '9px', fontWeight: 700, color: '#1a5f56', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '1.5px' }}>Document Verification</div>
                        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#1f2937', fontFamily: 'monospace', marginBottom: '4px', letterSpacing: '0.5px' }}>{refNumber}</div>
                        <div style={{ fontSize: '9px', color: '#4b5563' }}>Verify at <strong style={{ color: '#1a5f56' }}>www.smha.co.in/verify</strong> | Email: contact@smha.co.in</div>
                    </div>
                </div>

                {/* Footer - flexShrink: 0 */}
                <div style={{ background: 'linear-gradient(135deg, #1a5f56 0%, #2a8a7d 50%, #1a5f56 100%)', padding: '12px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', fontSize: '8px', flexShrink: 0 }}>
                    <div>
                        <div style={{ fontWeight: 600, fontSize: '9px', marginBottom: '2px' }}>Sattva - Mental Health & Wellness Initiative</div>
                        <div style={{ opacity: 0.85 }}>Non-Profit Organization | Belagavi, Karnataka, India</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontWeight: 600, fontSize: '10px' }}>www.smha.co.in</div>
                        <div style={{ fontStyle: 'italic', opacity: 0.85, fontSize: '7px' }}>"Your Mind Matters"</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div>Page 1 of 1</div>
                        <div>Issued: {new Date().toLocaleDateString('en-GB')}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
