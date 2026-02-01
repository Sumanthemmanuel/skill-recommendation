import { motion } from 'framer-motion';
import { useMemo } from 'react';

// Generate random particles
const generateParticles = (count: number) => {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 2,
        delay: Math.random() * 3,
        duration: Math.random() * 3 + 4,
    }));
};

// Generate sparkles
const generateSparkles = (count: number) => {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
    }));
};

export default function LoadingScreen() {
    const particles = useMemo(() => generateParticles(20), []);
    const sparkles = useMemo(() => generateSparkles(15), []);

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">

            {/* Aurora background effect */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
                    style={{
                        background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(20, 184, 166, 0.15) 60deg, transparent 120deg, rgba(6, 182, 212, 0.15) 180deg, transparent 240deg, rgba(59, 130, 246, 0.1) 300deg, transparent 360deg)',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
            </div>

            {/* Animated gradient orbs */}
            <motion.div
                className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-teal-300/40 to-cyan-400/30 dark:from-teal-500/20 dark:to-cyan-500/15 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.7, 0.4],
                    x: [0, 30, 0],
                    y: [0, 20, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-cyan-300/40 to-blue-400/30 dark:from-cyan-500/20 dark:to-blue-500/15 rounded-full blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.4, 0.7, 0.4],
                    x: [0, -30, 0],
                    y: [0, -20, 0],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-br from-emerald-300/30 to-teal-400/25 dark:from-emerald-500/15 dark:to-teal-500/10 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            {/* Floating particles */}
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 dark:from-teal-300 dark:to-cyan-400"
                    style={{
                        width: particle.size,
                        height: particle.size,
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                    }}
                    animate={{
                        y: [-20, 20, -20],
                        x: [-10, 10, -10],
                        opacity: [0.3, 0.8, 0.3],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Sparkles */}
            {sparkles.map((sparkle) => (
                <motion.div
                    key={`sparkle-${sparkle.id}`}
                    className="absolute"
                    style={{
                        left: `${sparkle.x}%`,
                        top: `${sparkle.y}%`,
                    }}
                    animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: sparkle.delay,
                        ease: "easeInOut",
                    }}
                >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                            fill="url(#sparkleGradient)"
                        />
                        <defs>
                            <linearGradient id="sparkleGradient" x1="0" y1="0" x2="24" y2="24">
                                <stop stopColor="#14b8a6" />
                                <stop offset="1" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                    </svg>
                </motion.div>
            ))}

            {/* Main content container */}
            <motion.div
                className="relative z-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                {/* Outer glow ring */}
                <motion.div
                    className="absolute inset-0 -m-8 rounded-full bg-gradient-to-br from-teal-400/20 to-cyan-400/20 blur-2xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Logo with breathing animation */}
                <motion.div
                    className="relative"
                    animate={{
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <motion.img
                        src="/logo.png"
                        alt="Sattva Logo"
                        className="w-36 h-36 md:w-44 md:h-44 rounded-full shadow-2xl shadow-teal-500/30 dark:shadow-teal-400/20"
                        animate={{
                            boxShadow: [
                                '0 25px 50px -12px rgba(20, 184, 166, 0.3)',
                                '0 25px 50px -12px rgba(6, 182, 212, 0.5)',
                                '0 25px 50px -12px rgba(20, 184, 166, 0.3)',
                            ],
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                </motion.div>

                {/* Magical rotating rings */}
                <motion.div
                    className="absolute inset-0 -m-6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <defs>
                            <linearGradient id="ring1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.8" />
                                <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.8" />
                            </linearGradient>
                        </defs>
                        <circle
                            cx="50" cy="50" r="48"
                            fill="none"
                            stroke="url(#ring1)"
                            strokeWidth="1.5"
                            strokeDasharray="15 8 30 8"
                        />
                    </svg>
                </motion.div>
                <motion.div
                    className="absolute inset-0 -m-10"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <defs>
                            <linearGradient id="ring2" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
                                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.6" />
                            </linearGradient>
                        </defs>
                        <circle
                            cx="50" cy="50" r="48"
                            fill="none"
                            stroke="url(#ring2)"
                            strokeWidth="1"
                            strokeDasharray="5 15 25 15"
                        />
                    </svg>
                </motion.div>

                {/* Orbiting dots */}
                {[0, 1, 2, 3].map((i) => (
                    <motion.div
                        key={`orbit-${i}`}
                        className="absolute inset-0 -m-12"
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 1.5,
                        }}
                    >
                        <motion.div
                            className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500"
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.6, 1, 0.6],
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                        />
                    </motion.div>
                ))}
            </motion.div>

            {/* Text section */}
            <motion.div
                className="mt-10 text-center relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                <motion.h1
                    className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 dark:from-teal-400 dark:via-cyan-400 dark:to-blue-400 bg-clip-text text-transparent"
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    style={{ backgroundSize: '200% 200%' }}
                >
                    Sattva
                </motion.h1>
                <motion.p
                    className="mt-2 text-lg font-medium bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    We care your Cure
                </motion.p>
            </motion.div>

            {/* Magical loading indicator */}
            <motion.div
                className="mt-8 flex items-center gap-1 relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500"
                        animate={{
                            y: [-8, 8, -8],
                            scale: [0.8, 1.2, 0.8],
                            opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            delay: i * 0.12,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </motion.div>

            {/* Bottom message with shimmer */}
            <motion.p
                className="mt-6 text-sm text-gray-500 dark:text-gray-400 relative z-10 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <motion.span
                    className="relative inline-block"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    ✨ Preparing your wellness journey... ✨
                </motion.span>
            </motion.p>
        </div>
    );
}
