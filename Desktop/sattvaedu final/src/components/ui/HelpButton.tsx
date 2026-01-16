import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CRISIS_RESOURCES } from '../../lib/questions';

export default function HelpButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Help button */}
            <div className="fixed bottom-8 right-8 z-50 group flex flex-col items-end">
                {/* Tooltip */}
                <div className="mb-2 px-4 py-2 bg-gray-800 dark:bg-white text-white dark:text-gray-900 text-xs font-bold rounded-md opacity-0 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-lg whitespace-nowrap">
                    Need Help?
                </div>

                {/* Button */}
                <button
                    onClick={() => setIsOpen(true)}
                    aria-label="Get Help"
                    className="bg-primary hover:bg-teal-600 text-white p-4 rounded-full shadow-lg hover:shadow-teal-500/40 transition-all duration-300 hover:scale-110 flex items-center justify-center border-2 border-white ring-2 ring-primary/20"
                >
                    <span className="material-icons text-3xl">support_agent</span>
                </button>
            </div>

            {/* Help modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed bottom-24 right-8 z-50 w-full max-w-md"
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
                                {/* Header */}
                                <div className="bg-gradient-to-r from-primary to-teal-500 p-6 text-white">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="material-icons text-3xl">favorite</span>
                                            <div>
                                                <h3 className="text-xl font-bold">We're Here For You</h3>
                                                <p className="text-teal-100 text-sm">आपके लिए यहाँ हैं</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                        >
                                            <span className="material-icons">close</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 space-y-4">
                                    <p className="text-gray-600 dark:text-gray-300">
                                        If you're feeling overwhelmed or need someone to talk to, these resources are available:
                                    </p>

                                    {CRISIS_RESOURCES.map((resource, index) => (
                                        <a
                                            key={index}
                                            href={`tel:${resource.phone.replace(/[^0-9]/g, '')}`}
                                            className="block p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-all group"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                    <span className="material-icons">call</span>
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-semibold text-gray-800 dark:text-white">
                                                        {resource.name}
                                                    </h4>
                                                    <p className="text-primary font-bold">{resource.phone}</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {resource.description}
                                                    </p>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        {resource.available}
                                                    </p>
                                                </div>
                                            </div>
                                        </a>
                                    ))}

                                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                                            Remember: Seeking help is a sign of strength 💚
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
