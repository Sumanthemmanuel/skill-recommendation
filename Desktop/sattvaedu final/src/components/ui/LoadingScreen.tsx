import { motion } from 'framer-motion';

export default function LoadingScreen() {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            {/* Animated background circles */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute -top-20 -left-20 w-96 h-96 bg-teal-200/30 dark:bg-teal-500/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute -bottom-20 -right-20 w-96 h-96 bg-cyan-200/30 dark:bg-cyan-500/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            {/* Logo with breathing animation */}
            <motion.div
                className="relative z-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <img
                        src="/logo.png"
                        alt="Sattva Logo"
                        className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-2xl shadow-teal-500/20"
                    />
                </motion.div>

                {/* Rotating ring around logo */}
                <motion.div
                    className="absolute inset-0 -m-4"
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle
                            cx="50"
                            cy="50"
                            r="48"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="1"
                            strokeDasharray="20 10"
                            className="opacity-40"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#0D9488" />
                                <stop offset="50%" stopColor="#06B6D4" />
                                <stop offset="100%" stopColor="#0D9488" />
                            </linearGradient>
                        </defs>
                    </svg>
                </motion.div>
            </motion.div>

            {/* Text with stagger animation */}
            <motion.div
                className="mt-8 text-center relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
            >
                <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-2">
                    Sattva
                </h1>
                <motion.p
                    className="text-lg text-primary font-medium tracking-wide"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    We care your Cure
                </motion.p>
            </motion.div>

            {/* Loading dots */}
            <motion.div
                className="mt-8 flex gap-2 relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="w-3 h-3 rounded-full bg-primary"
                        animate={{
                            y: [-5, 5, -5],
                            opacity: [0.3, 1, 0.3]
                        }}
                        transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </motion.div>

            {/* Subtle message */}
            <motion.p
                className="mt-6 text-sm text-gray-400 dark:text-gray-500 relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                Preparing your wellness journey...
            </motion.p>
        </div>
    );
}
