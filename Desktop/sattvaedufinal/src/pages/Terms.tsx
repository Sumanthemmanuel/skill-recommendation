import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Terms() {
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
                            <span className="material-icons text-3xl text-primary">description</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-800 dark:text-white mb-2">
                            Terms of Service
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">
                            Last updated: December 2024
                        </p>
                    </div>

                    {/* Content */}
                    <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">check_circle</span>
                                Acceptance of Terms
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                By accessing and using Sattva Edu (smha.co.in), you accept and agree to be
                                bound by these Terms of Service. If you do not agree to these terms, please
                                do not use our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">psychology</span>
                                Nature of Service
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Sattva Edu provides a mental wellness self-assessment tool for educational
                                purposes only. Our service is designed to help students understand their
                                emotional well-being and is available in English, Hindi, and Kannada.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">warning</span>
                                Disclaimer
                            </h2>
                            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-xl p-4">
                                <p className="text-gray-700 dark:text-gray-300 font-medium">
                                    <strong>Important:</strong> This assessment is NOT a medical diagnosis.
                                    It does not replace professional mental health care, counseling, or medical advice.
                                    If you are experiencing mental health concerns, please consult a qualified
                                    healthcare professional.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">person</span>
                                Eligibility
                            </h2>
                            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
                                <li>You must be at least 13 years of age to use this service</li>
                                <li>Users under 18 require parental or guardian consent</li>
                                <li>By using this service, you confirm that you meet these requirements</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">verified_user</span>
                                User Responsibilities
                            </h2>
                            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
                                <li>Provide honest responses to get meaningful results</li>
                                <li>Do not misuse or attempt to manipulate the assessment</li>
                                <li>Keep your account credentials secure</li>
                                <li>Respect the intellectual property of Sattva Edu</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">copyright</span>
                                Intellectual Property
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                All content, design, graphics, and assessments on Sattva Edu are the
                                intellectual property of Sattva Edu and are protected under applicable
                                copyright and trademark laws of India.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">block</span>
                                Limitation of Liability
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Sattva Edu shall not be liable for any indirect, incidental, special, or
                                consequential damages arising from your use of this service. We provide
                                this service "as is" without warranties of any kind.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">gavel</span>
                                Governing Law
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                These terms are governed by the laws of India, including the Information
                                Technology Act, 2000, the Mental Healthcare Act, 2017, and the Digital
                                Personal Data Protection Act, 2023.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">update</span>
                                Changes to Terms
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                We reserve the right to modify these terms at any time. Continued use of
                                the service after changes constitutes acceptance of the updated terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">email</span>
                                Contact
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                For questions about these Terms of Service, contact us at:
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
