import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Valid certificates database (in production, this would be from a backend)
const validCertificates: Record<string, {
    name: string;
    role: string;
    issueDate: string;
    validUntil: string;
    type: string;
    status: 'valid' | 'expired' | 'revoked';
}> = {
    // Co-Founder Certificates
    'SATTVA/CERT/2026/COF-SE': {
        name: 'Mr. Sumanth Emmanuel',
        role: 'Founder & Captain',
        issueDate: '2nd November, 2025',
        validUntil: 'Perpetual',
        type: 'Certificate of Appointment - Founder',
        status: 'valid'
    },
    'SATTVA/CERT/2026/COF-DGB': {
        name: 'Mr. Doddana Gouda Bavital',
        role: 'Co-Founder & Club and Content Head',
        issueDate: '2nd November, 2025',
        validUntil: 'Perpetual',
        type: 'Certificate of Appointment - Co-Founder',
        status: 'valid'
    },
    'SATTVA/CERT/2026/COF-SN': {
        name: 'Mr. Sumant Nilavani',
        role: 'Co-Founder & Research Head',
        issueDate: '2nd November, 2025',
        validUntil: 'Perpetual',
        type: 'Certificate of Appointment - Co-Founder',
        status: 'valid'
    },
    'SATTVA/CERT/2026/COF-SSD': {
        name: 'Mr. Sunilkumar S Danawade',
        role: 'Co-Founder & Legal Head',
        issueDate: '2nd November, 2025',
        validUntil: 'Perpetual',
        type: 'Certificate of Appointment - Co-Founder',
        status: 'valid'
    },
    'SATTVA/CERT/2026/COF-R': {
        name: 'Mr. Rajkumar',
        role: 'Co-Founder & Cultural and Outreach Head',
        issueDate: '2nd November, 2025',
        validUntil: 'Perpetual',
        type: 'Certificate of Appointment - Co-Founder',
        status: 'valid'
    },

    // Official Proposal Letters
    'SATTVA/PROP/2026/NIMHANS-001': {
        name: 'Sattva Student-Led Movement',
        role: 'Proposal to NIMHANS Bengaluru',
        issueDate: '22nd February, 2026',
        validUntil: 'Perpetual',
        type: 'Proposal Letter – Partnership & Clinical Validation Request',
        status: 'valid'
    }
};

export default function Verify() {
    const [referenceNumber, setReferenceNumber] = useState('');
    const [verificationResult, setVerificationResult] = useState<null | 'valid' | 'invalid' | 'expired' | 'revoked'>(null);
    const [certificateDetails, setCertificateDetails] = useState<typeof validCertificates[string] | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate verification delay
        setTimeout(() => {
            const trimmedRef = referenceNumber.trim().toUpperCase();

            // Check hardcoded certificates first
            let certificate = validCertificates[trimmedRef];

            // If not found, check localStorage for generated documents
            if (!certificate) {
                try {
                    const storedCerts = JSON.parse(localStorage.getItem('sattva_certificates') || '{}');
                    if (storedCerts[trimmedRef]) {
                        certificate = storedCerts[trimmedRef];
                    }
                } catch (err) {
                    console.error('Error reading stored certificates:', err);
                }
            }

            if (certificate) {
                setCertificateDetails(certificate);
                setVerificationResult(certificate.status);
            } else {
                setCertificateDetails(null);
                setVerificationResult('invalid');
            }
            setIsLoading(false);
        }, 1500);
    };

    const resetVerification = () => {
        setReferenceNumber('');
        setVerificationResult(null);
        setCertificateDetails(null);
    };

    return (
        <div className="min-h-screen pt-24 pb-16 px-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest rounded-full mb-6">
                        <span className="material-icons text-sm">verified</span>
                        Document Verification
                    </span>
                    <h1 className="font-display text-4xl md:text-5xl text-gray-900 dark:text-white font-bold mb-4">
                        Verify Certificate
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Enter the document reference number to verify its authenticity
                    </p>
                </motion.div>

                {/* Verification Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
                >
                    {!verificationResult ? (
                        <form onSubmit={handleVerify} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                                    Document Reference Number
                                </label>
                                <input
                                    type="text"
                                    value={referenceNumber}
                                    onChange={(e) => setReferenceNumber(e.target.value)}
                                    placeholder="e.g., SATTVA/CERT/2025/CAP-001"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-center font-mono text-lg"
                                    required
                                />
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                                    The reference number can be found at the bottom of the certificate
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || !referenceNumber.trim()}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-teal-600 text-white font-bold text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                            >
                                {isLoading ? (
                                    <>
                                        <span className="material-icons animate-spin">refresh</span>
                                        Verifying...
                                    </>
                                ) : (
                                    <>
                                        <span className="material-icons">search</span>
                                        Verify Document
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <div className="space-y-6">
                            {/* Result Display */}
                            {verificationResult === 'valid' && certificateDetails && (
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center"
                                >
                                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <span className="material-icons text-5xl text-green-600 dark:text-green-400">verified</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                                        ✓ Document Verified
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                                        This certificate is authentic and valid
                                    </p>

                                    <div className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-2xl p-6 text-left space-y-4 border border-green-200 dark:border-green-800">
                                        <h3 className="font-bold text-gray-900 dark:text-white text-lg border-b border-green-200 dark:border-green-700 pb-2">
                                            Certificate Details
                                        </h3>
                                        <div className="grid gap-3">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 dark:text-gray-400">Reference:</span>
                                                <span className="font-mono font-bold text-gray-900 dark:text-white">{referenceNumber.toUpperCase()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 dark:text-gray-400">Certificate Type:</span>
                                                <span className="font-semibold text-gray-900 dark:text-white">{certificateDetails.type}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 dark:text-gray-400">Issued To:</span>
                                                <span className="font-semibold text-gray-900 dark:text-white">{certificateDetails.name}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 dark:text-gray-400">Role:</span>
                                                <span className="font-semibold text-primary">{certificateDetails.role}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 dark:text-gray-400">Issue Date:</span>
                                                <span className="font-semibold text-gray-900 dark:text-white">{certificateDetails.issueDate}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600 dark:text-gray-400">Valid Until:</span>
                                                <span className="font-semibold text-gray-900 dark:text-white">{certificateDetails.validUntil}</span>
                                            </div>
                                            <div className="flex justify-between items-center pt-2 border-t border-green-200 dark:border-green-700">
                                                <span className="text-gray-600 dark:text-gray-400">Status:</span>
                                                <span className="px-3 py-1 rounded-full bg-green-500 text-white text-sm font-bold">
                                                    ✓ VALID
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {verificationResult === 'invalid' && (
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center"
                                >
                                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                        <span className="material-icons text-5xl text-red-600 dark:text-red-400">cancel</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
                                        ✗ Document Not Found
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                                        No certificate found with reference number:
                                    </p>
                                    <p className="font-mono font-bold text-lg text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 py-2 px-4 rounded-lg inline-block">
                                        {referenceNumber.toUpperCase()}
                                    </p>
                                    <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
                                        <p className="text-sm text-amber-700 dark:text-amber-300 mb-2">
                                            <strong>Note:</strong> If this document was recently generated, verification may take up to 24 hours to sync with our database.
                                        </p>
                                    </div>
                                    <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
                                        <p className="text-sm text-red-700 dark:text-red-300">
                                            <strong>Warning:</strong> If this is a physical document claiming to be from Sattva and it cannot be verified, it may be fraudulent. Please contact us at{' '}
                                            <a href="mailto:contact@smha.co.in" className="underline font-bold">contact@smha.co.in</a>{' '}
                                            for manual verification.
                                        </p>
                                    </div>
                                </motion.div>
                            )}

                            {verificationResult === 'expired' && (
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center"
                                >
                                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                                        <span className="material-icons text-5xl text-amber-600 dark:text-amber-400">schedule</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                                        Document Expired
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-300">
                                        This certificate was valid but has now expired.
                                    </p>
                                </motion.div>
                            )}

                            {/* Verify Another Button */}
                            <button
                                onClick={resetVerification}
                                className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-icons">refresh</span>
                                Verify Another Document
                            </button>
                        </div>
                    )}
                </motion.div>

                {/* Info Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-8 text-center"
                >
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
                        <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2 flex items-center justify-center gap-2">
                            <span className="material-icons text-sm">info</span>
                            How Verification Works
                        </h3>
                        <p className="text-sm text-blue-700 dark:text-blue-400">
                            Every official document issued by Sattva contains a unique reference number.
                            Enter this number above to confirm the document's authenticity.
                            If you have any concerns, please contact us directly.
                        </p>
                    </div>

                    <div className="mt-6">
                        <Link
                            to="/contact"
                            className="text-primary hover:underline font-semibold inline-flex items-center gap-1"
                        >
                            <span className="material-icons text-sm">mail</span>
                            Contact Us for Support
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
