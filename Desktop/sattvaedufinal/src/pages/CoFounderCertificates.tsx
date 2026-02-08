import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

// All Co-founders
const CO_FOUNDERS = [
    { name: 'Sumanth Emmanuel', role: 'Founder & Captain', startDate: '2025-01-01' },
    { name: 'Doddana Gouda Bavital', role: 'Co-Founder & Club and Content Head', startDate: '2025-01-01' },
    { name: 'Sumant Nilavani', role: 'Co-Founder & Research Head', startDate: '2025-01-01' },
    { name: 'Sunilkumar S Danawade', role: 'Co-Founder & Legal Head', startDate: '2025-01-01' },
    { name: 'Rajkumar', role: 'Co-Founder & Cultural and Outreach Head', startDate: '2025-01-01' },
];

const ADMIN_PASSWORD = 'SattvaAdmin@2026';

const formatDate = (date: string) => {
    const d = new Date(date);
    const day = d.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' :
        day === 2 || day === 22 ? 'nd' :
            day === 3 || day === 23 ? 'rd' : 'th';
    return `${day}${suffix} ${d.toLocaleString('en-US', { month: 'long' })}, ${d.getFullYear()}`;
};

const generateRefNumber = (name: string) => {
    const year = new Date().getFullYear();
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    return `SATTVA/CERT/${year}/COF-${initials}`;
};

export default function CoFounderCertificates() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [selectedFounder, setSelectedFounder] = useState<number | null>(null);
    const previewRef = useRef<HTMLDivElement>(null);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Invalid password');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    // Login Screen
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
                <div className="bg-gray-800 rounded-xl p-8 max-w-md w-full border border-gray-700">
                    <div className="text-center mb-6">
                        <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-teal-600 flex items-center justify-center">
                            <span className="material-icons text-2xl text-white">badge</span>
                        </div>
                        <h1 className="text-xl font-bold text-white mb-1">Co-Founder Certificates</h1>
                        <p className="text-gray-400 text-sm">Generate appointment certificates</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        {error && (
                            <p className="text-red-400 text-sm text-center">{error}</p>
                        )}
                        <button
                            type="submit"
                            className="w-full py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors"
                        >
                            Access
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <Link to="/team-admin" className="text-gray-400 hover:text-white text-sm">
                            ← Back to Admin
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Founder Selection
    if (selectedFounder === null) {
        return (
            <div className="min-h-screen bg-gray-900 text-white py-8 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-bold">Co-Founder Certificates</h1>
                            <p className="text-gray-400 text-sm">Select a co-founder to generate certificate</p>
                        </div>
                        <button
                            onClick={() => setIsAuthenticated(false)}
                            className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 text-sm"
                        >
                            Logout
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CO_FOUNDERS.map((founder, index) => (
                            <button
                                key={founder.name}
                                onClick={() => setSelectedFounder(index)}
                                className="p-5 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500 transition-all text-left group"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-teal-600/20 flex items-center justify-center text-teal-400 font-bold text-sm">
                                        {founder.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-white group-hover:text-teal-400 transition-colors">{founder.name}</div>
                                        <div className="text-sm text-gray-400">{founder.role}</div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <Link to="/generate-document" className="text-gray-400 hover:text-white text-sm">
                            Need other documents? → Document Generator
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Certificate Preview
    const founder = CO_FOUNDERS[selectedFounder];
    const refNumber = generateRefNumber(founder.name);

    return (
        <div className="min-h-screen bg-gray-100 py-6 px-4">
            {/* Controls */}
            <div className="max-w-[210mm] mx-auto mb-4 flex justify-between items-center print:hidden">
                <button
                    onClick={() => setSelectedFounder(null)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                    <span className="material-icons text-sm">arrow_back</span>
                    Back
                </button>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-6 py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700"
                >
                    <span className="material-icons text-sm">download</span>
                    Download PDF
                </button>
            </div>

            {/* Certificate - Clean A4 Single Page */}
            <div ref={previewRef} className="max-w-[210mm] mx-auto bg-white shadow-lg print:shadow-none" style={{ minHeight: '297mm' }}>
                <style>{`
                    @media print {
                        @page { size: A4; margin: 0; }
                        body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    }
                `}</style>

                {/* Header */}
                <div className="bg-gradient-to-r from-[#2C5364] via-[#4A7C59] to-[#2C5364] px-10 py-6">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="p-1 bg-white/20 rounded-full">
                                <img src="/logo.png" alt="Sattva" className="w-14 h-14 rounded-full object-cover" />
                            </div>
                            <div className="text-white">
                                <div className="text-3xl font-bold tracking-wide">Sattva</div>
                                <div className="text-sm opacity-80">Mental Health & Wellness Initiative</div>
                            </div>
                        </div>
                        <div className="text-right text-white text-xs">
                            <div>✉ contact@smha.co.in</div>
                            <div>🌐 www.smha.co.in</div>
                            <div>📍 Belagavi, Karnataka, India</div>
                        </div>
                    </div>
                </div>

                {/* Accent */}
                <div className="h-1.5 bg-gradient-to-r from-[#4A7C59] via-[#6B9AC4] to-[#4A7C59]" />

                {/* Content */}
                <div className="px-12 py-10">
                    {/* Title */}
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-[#2C5364] tracking-wider uppercase mb-2">
                            Certificate of Appointment
                        </h1>
                        <div className="w-32 h-1 bg-gradient-to-r from-[#4A7C59] to-[#6B9AC4] mx-auto rounded-full" />
                    </div>

                    {/* Reference & Date */}
                    <div className="flex justify-between items-start mb-8 text-sm">
                        <div>
                            <span className="text-gray-500">Reference No:</span>
                            <span className="font-mono font-bold text-[#2C5364] ml-2">{refNumber}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Date of Issue:</span>
                            <span className="font-semibold text-gray-800 ml-2">{formatDate(new Date().toISOString())}</span>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="mb-10">
                        <p className="text-base text-gray-700 mb-4">To Whom It May Concern,</p>

                        <div className="bg-gradient-to-r from-gray-50 to-white border-l-4 border-[#4A7C59] pl-6 py-4 mb-6">
                            <p className="text-base text-gray-800 leading-relaxed">
                                This is to officially certify that <strong className="text-[#2C5364] text-lg">{founder.name}</strong>,
                                {founder.role.includes('Founder & Captain') ? (
                                    <span> the <strong className="text-[#4A7C59]">Founder & Captain</strong></span>
                                ) : (
                                    <span> <strong className="text-[#4A7C59]">{founder.role}</strong></span>
                                )} of <strong>Sattva - Mental Health & Wellness Initiative</strong>,
                                has been duly appointed to this position.
                            </p>
                        </div>

                        <p className="text-base text-gray-700 leading-relaxed mb-4">
                            The appointment commenced on <strong className="text-[#4A7C59]">{formatDate(founder.startDate)}</strong> and
                            remains in effect until further notice from the organization.
                        </p>

                        <p className="text-base text-gray-700 leading-relaxed mb-4">
                            In this capacity, {founder.name.split(' ')[0]} is authorized to represent Sattva in all official matters,
                            participate in decision-making processes, and undertake responsibilities aligned with the
                            organization's mission of promoting mental health and wellness among students.
                        </p>

                        <p className="text-base text-gray-700 leading-relaxed">
                            This certificate is issued for all official and administrative purposes. The information contained
                            herein is true, accurate, and verifiable through our official channels.
                        </p>
                    </div>

                    {/* Seal */}
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 rounded-full border-3 border-[#2C5364] bg-gradient-to-br from-gray-50 to-white flex flex-col items-center justify-center relative shadow-md">
                            <div className="absolute w-20 h-20 rounded-full border border-dashed border-[#4A7C59]" />
                            <span className="text-[6px] font-bold text-[#2C5364] absolute top-2">★ OFFICIAL SEAL ★</span>
                            <img src="/logo.png" alt="Seal" className="w-10 h-10 rounded-full object-cover" />
                            <span className="text-[6px] font-semibold text-[#4A7C59] absolute bottom-2">EST. 2025</span>
                        </div>
                    </div>

                    {/* Signatories - All in one row */}
                    <div className="mb-8">
                        <div className="text-xs font-semibold text-[#2C5364] uppercase text-center mb-4 tracking-wider">
                            Authorized Signatories
                        </div>
                        <div className="grid grid-cols-5 gap-3">
                            {CO_FOUNDERS.map((f) => (
                                <div key={f.name} className="text-center">
                                    <div className="h-8 border-b-2 border-[#4A7C59] mb-2" />
                                    <div className="text-xs font-bold text-gray-800 leading-tight">{f.name}</div>
                                    <div className="text-[9px] text-gray-500 leading-tight">{f.role.replace('Co-Founder & ', '')}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Verification */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                        <div className="text-xs font-semibold text-[#2C5364] uppercase mb-2">Document Verification</div>
                        <div className="font-mono text-sm font-bold text-gray-800 mb-1">{refNumber}</div>
                        <div className="text-xs text-gray-600">
                            Verify at <strong className="text-[#4A7C59]">www.smha.co.in/verify</strong> | Email: contact@smha.co.in
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-100 px-10 py-3 flex justify-between items-center text-xs text-gray-500 border-t">
                    <div>
                        <div className="font-semibold text-gray-700">Sattva - Mental Health & Wellness Initiative</div>
                        <div>Non-Profit Organization | Belagavi, Karnataka, India</div>
                    </div>
                    <div className="text-center">
                        <div className="font-semibold text-[#2C5364]">www.smha.co.in</div>
                        <div className="italic text-[#4A7C59] text-[10px]">"Your Mind Matters"</div>
                    </div>
                    <div className="text-right">
                        <div>Page 1 of 1</div>
                        <div>Issued: {new Date().toLocaleDateString('en-GB')}</div>
                    </div>
                </div>

                {/* Bottom Accent */}
                <div className="h-1.5 bg-gradient-to-r from-[#2C5364] via-[#4A7C59] to-[#2C5364]" />
            </div>
        </div>
    );
}
