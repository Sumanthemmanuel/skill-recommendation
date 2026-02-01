import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CRISIS_RESOURCES } from '../lib/questions';
import { sanitizeContactForm, checkRateLimit } from '../lib/sanitize';

export default function Contact() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [validationErrors, setValidationErrors] = useState<string[]>([]);
    const [rateLimitError, setRateLimitError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setValidationErrors([]);
        setRateLimitError(null);

        // Rate limiting check (5 submissions per minute)
        const rateLimit = checkRateLimit('contact-form', 5, 60000);
        if (!rateLimit.allowed) {
            const waitSeconds = Math.ceil(rateLimit.resetInMs / 1000);
            setRateLimitError(`Please wait ${waitSeconds} seconds before submitting again.`);
            return;
        }

        // Sanitize and validate form data
        const { isValid, errors, sanitized } = sanitizeContactForm(formData);
        if (!isValid) {
            setValidationErrors(errors);
            return;
        }

        setIsSubmitting(true);

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

        // Check if access key is configured
        if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
            console.log('Web3Forms not configured, using mailto fallback');
            const mailtoLink = `mailto:support@smha.co.in?subject=${encodeURIComponent(`[${sanitized.subject}] Contact from ${sanitized.name}`)}&body=${encodeURIComponent(`Name: ${sanitized.name}\nEmail: ${sanitized.email}\nSubject: ${sanitized.subject}\n\nMessage:\n${sanitized.message}`)}`;
            window.location.href = mailtoLink;
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            return;
        }

        try {
            // Web3Forms sends to the email registered with the access key
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: sanitized.name,
                    email: sanitized.email,
                    subject: `[${sanitized.subject}] Contact from ${sanitized.name} - Sattva Edu`,
                    message: sanitized.message,
                    from_name: 'Sattva Edu Contact Form',
                }),
            });

            const result = await response.json();
            console.log('Web3Forms response:', result);

            if (result.success) {
                setIsSubmitted(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                console.error('Web3Forms error:', result);
                // Fallback to mailto if Web3Forms fails
                const mailtoLink = `mailto:support@smha.co.in?subject=${encodeURIComponent(`[${sanitized.subject}] Contact from ${sanitized.name}`)}&body=${encodeURIComponent(`Name: ${sanitized.name}\nEmail: ${sanitized.email}\nSubject: ${sanitized.subject}\n\nMessage:\n${sanitized.message}`)}`;
                window.location.href = mailtoLink;
                setIsSubmitted(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
            }
        } catch (error) {
            console.error('Web3Forms fetch error:', error);
            // Fallback to mailto if fetch fails
            const mailtoLink = `mailto:support@smha.co.in?subject=${encodeURIComponent(`[${sanitized.subject}] Contact from ${sanitized.name}`)}&body=${encodeURIComponent(`Name: ${sanitized.name}\nEmail: ${sanitized.email}\nSubject: ${sanitized.subject}\n\nMessage:\n${sanitized.message}`)}`;
            window.location.href = mailtoLink;
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <div className="min-h-screen pt-24 pb-16 relative">
            {/* Background Image - Using new Whisk mountain lake */}
            <div
                className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20"
                style={{ backgroundImage: "url('/about-bg-new.jpg')" }}
            />
            {/* Decorative blur elements for depth */}
            <div className="fixed top-0 right-0 w-96 h-96 bg-teal-300/20 dark:bg-teal-800/10 rounded-full blur-3xl -z-15" />
            <div className="fixed bottom-0 left-0 w-96 h-96 bg-purple-300/20 dark:bg-purple-800/10 rounded-full blur-3xl -z-15" />
            {/* Overlay with calming gradient */}
            <div className="fixed inset-0 bg-gradient-to-br from-white/60 via-teal-50/30 to-purple-50/30 dark:from-gray-900/70 dark:via-teal-950/30 dark:to-purple-950/30 -z-10" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest rounded-full mb-6">
                        <span className="material-icons text-sm">mail</span>
                        {t('contact.badge')}
                    </span>
                    <h1 className="font-display text-4xl md:text-6xl text-gray-900 dark:text-white font-bold mb-6">
                        {t('contact.title')}
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        {t('contact.subtitle')}
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-teal-300 via-primary to-purple-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500 group-hover:duration-200" />
                        <div className="relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-white/40 dark:border-white/10">
                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400">
                                        <span className="material-icons text-4xl">check_circle</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                                        {t('contact.success.title')}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                                        {t('contact.success.message')}
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="text-primary hover:text-teal-700 font-medium"
                                    >
                                        {t('contact.success.sendAnother')}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Validation Errors Display */}
                                    {(validationErrors.length > 0 || rateLimitError) && (
                                        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800">
                                            <div className="flex items-start gap-3">
                                                <span className="material-icons text-red-500 text-xl">error</span>
                                                <div className="flex-1">
                                                    {rateLimitError && (
                                                        <p className="text-red-600 dark:text-red-400 font-medium">{rateLimitError}</p>
                                                    )}
                                                    {validationErrors.length > 0 && (
                                                        <ul className="text-red-600 dark:text-red-400 text-sm space-y-1">
                                                            {validationErrors.map((error, idx) => (
                                                                <li key={idx}>• {error}</li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                {t('contact.form.name')}
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                                placeholder={t('contact.form.namePlaceholder')}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                {t('contact.form.email')}
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                                placeholder={t('contact.form.emailPlaceholder')}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            {t('contact.form.subject')}
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none"
                                            >
                                                <option value="">{t('contact.form.selectTopic')}</option>
                                                <option value="general">{t('contact.form.topics.general')}</option>
                                                <option value="feedback">{t('contact.form.topics.feedback')}</option>
                                                <option value="partnership">{t('contact.form.topics.partnership')}</option>
                                                <option value="technical">{t('contact.form.topics.technical')}</option>
                                                <option value="media">{t('contact.form.topics.media')}</option>
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                                                <span className="material-icons">expand_more</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            {t('contact.form.message')}
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none outline-none"
                                            placeholder={t('contact.form.messagePlaceholder')}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary via-teal-500 to-primary hover:from-teal-500 hover:via-primary hover:to-teal-500 text-white font-bold text-lg transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-primary/20 btn-satisfying transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                {t('contact.form.sending')}
                                            </>
                                        ) : (
                                            <>
                                                {t('contact.form.send')}
                                                <span className="material-icons">send</span>
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        {/* Quick Contact */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-violet-50/60 to-blue-50/60 dark:from-violet-900/30 dark:to-blue-900/30 backdrop-blur-sm rounded-2xl shadow-lg border border-violet-100/50 dark:border-violet-800/50 p-6 group transition-all hover:shadow-xl hover:shadow-violet-200/30 dark:hover:shadow-violet-900/20">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-200/50 dark:bg-violet-800/20 rounded-full blur-2xl -mr-16 -mt-16 transition-all group-hover:scale-150" />
                            <h3 className="relative font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                <span className="p-2 rounded-lg bg-violet-100 dark:bg-violet-800 text-violet-600 dark:text-violet-300">
                                    <span className="material-icons text-xl">contact_support</span>
                                </span>
                                {t('contact.info.quickContact')}
                            </h3>
                            <div className="relative space-y-4">
                                <a
                                    href="mailto:support@smha.co.in"
                                    className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors p-3 rounded-xl hover:bg-white/70 dark:hover:bg-gray-800/70"
                                >
                                    <span className="material-icons text-violet-500">email</span>
                                    <span className="font-medium">support@smha.co.in</span>
                                </a>
                            </div>
                        </div>

                        {/* Crisis Resources */}
                        <div className="relative overflow-hidden bg-red-50/50 dark:bg-red-900/20 backdrop-blur-sm rounded-2xl shadow-lg border border-red-100 dark:border-red-800 p-6 group transition-all hover:shadow-xl">
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-100/50 dark:bg-red-800/20 rounded-full blur-2xl -ml-16 -mb-16 transition-all group-hover:scale-150" />
                            <h3 className="relative font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                <span className="p-2 rounded-lg bg-red-100 dark:bg-red-800 text-red-600 dark:text-red-300">
                                    <span className="material-icons text-xl">emergency</span>
                                </span>
                                {t('contact.crisis.title')}
                            </h3>
                            <p className="relative text-sm text-gray-600 dark:text-gray-300 mb-4 bg-white/50 dark:bg-gray-800/50 p-3 rounded-lg border border-red-50 dark:border-red-900/50 text-xs">
                                {t('contact.crisis.message')}
                            </p>
                            <div className="relative space-y-3">
                                {CRISIS_RESOURCES.slice(0, 2).map((resource, index) => (
                                    <a
                                        key={index}
                                        href={`tel:${resource.phone.replace(/[^0-9]/g, '')}`}
                                        className="flex items-center justify-between p-3 rounded-xl bg-white/80 dark:bg-gray-800/80 hover:shadow-md transition-all hover:scale-[1.02]"
                                    >
                                        <div className="font-semibold text-gray-800 dark:text-white text-sm">
                                            {resource.name}
                                        </div>
                                        <div className="text-red-500 font-bold bg-red-50 dark:bg-red-900/30 px-2 py-1 rounded text-xs">
                                            {resource.phone}
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-violet-50/60 to-pink-50/60 dark:from-violet-900/30 dark:to-pink-900/30 backdrop-blur-sm rounded-2xl shadow-lg border border-violet-100/50 dark:border-violet-800/50 p-6 group transition-all hover:shadow-xl hover:shadow-violet-200/30 dark:hover:shadow-violet-900/20">
                            <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-violet-200/50 dark:bg-violet-800/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 transition-all group-hover:scale-150" />
                            <h3 className="relative font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                <span className="p-2 rounded-lg bg-violet-100 dark:bg-violet-800 text-violet-600 dark:text-violet-300">
                                    <span className="material-icons text-xl">share</span>
                                </span>
                                {t('contact.social.followUs')}
                            </h3>
                            <div className="relative flex gap-4 justify-center">
                                {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                                    <a
                                        key={social}
                                        href={`https://${social}.com/sattva`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/icon w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-500 hover:text-white transition-all hover:-translate-y-1 hover:shadow-md relative overflow-hidden"
                                    >
                                        <div className={`absolute inset-0 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${social === 'facebook' ? 'from-blue-500 to-blue-600' :
                                            social === 'twitter' ? 'from-sky-400 to-sky-500' :
                                                social === 'instagram' ? 'from-pink-500 to-orange-500' :
                                                    'from-blue-600 to-blue-700'
                                            }`} />
                                        <span className="material-icons relative z-10">
                                            {social === 'facebook' ? 'facebook' :
                                                social === 'twitter' ? 'tag' :
                                                    social === 'instagram' ? 'photo_camera' :
                                                        'work'}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
