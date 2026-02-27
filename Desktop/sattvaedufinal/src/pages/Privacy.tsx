import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Privacy() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-24 pb-16 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="liquid-glass liquid-glass-shine rounded-3xl shadow-xl p-8 md:p-12"
                >
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 rounded-full liquid-glass flex items-center justify-center mx-auto mb-4">
                            <span className="material-icons text-3xl text-primary">security</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-800 dark:text-white mb-2">
                            Privacy Policy
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">
                            Last updated: December 2024
                        </p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">info</span>
                                Introduction
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Sattva Edu ("we", "our", or "us") is committed to protecting your privacy.
                                This Privacy Policy explains how we collect, use, and safeguard your information
                                when you use our mental wellness assessment platform at smha.co.in.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">database</span>
                                Information We Collect
                            </h2>
                            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
                                <li><strong>Assessment Responses:</strong> Your answers to the mental wellness questionnaire are stored locally on your device and are not transmitted to our servers.</li>
                                <li><strong>Account Information:</strong> If you create an account, we collect your email address and name for authentication purposes.</li>
                                <li><strong>Usage Data:</strong> We may collect anonymous analytics data to improve our services.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">storage</span>
                                Data Storage & Security
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Your assessment data is stored locally on your device using browser storage.
                                We use Firebase Authentication for secure account management. We implement
                                industry-standard security measures to protect your information.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">share</span>
                                Information Sharing
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                We do not sell, trade, or share your personal information with third parties.
                                Your assessment results are private and accessible only to you.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">gavel</span>
                                Your Rights (DPDP Act, 2023)
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Under the Digital Personal Data Protection Act, 2023 of India, you have the right to:
                            </p>
                            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
                                <li>Access your personal data</li>
                                <li>Request correction of inaccurate data</li>
                                <li>Request deletion of your data</li>
                                <li>Withdraw consent at any time</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">child_care</span>
                                Children's Privacy
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Our service is intended for users aged 13 and above. Users under 18 should
                                have parental consent as per POCSO Act, 2012 and applicable laws.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">email</span>
                                Contact Us
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                For any privacy-related questions or to exercise your rights, please contact us at:
                            </p>
                            <p className="text-primary font-semibold">
                                support@smha.co.in
                            </p>
                        </section>
                    </div>

                    {/* Back Link */}
                    <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-primary hover:underline"
                        >
                            <span className="material-icons">arrow_back</span>
                            Back to Home
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
