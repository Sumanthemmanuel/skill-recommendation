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
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#030712]">
            {/* Ambient Noise Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>

            {/* Aurora background effect */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
                    style={{
                        background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(20, 184, 166, 0.2) 60deg, transparent 120deg, rgba(6, 182, 212, 0.2) 180deg, transparent 240deg, rgba(59, 130, 246, 0.15) 300deg, transparent 360deg)',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
            </div>

            {/* Animated gradient orbs */}
            <motion.div
                className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-br from-teal-500/30 to-cyan-500/20 rounded-full blur-[120px]"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.7, 0.4],
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/20 to-indigo-600/10 rounded-full blur-[150px]"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.3, 0.6, 0.3],
                    x: [0, -50, 0],
                    y: [0, -30, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating particles */}
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full bg-cyan-400/40"
                    style={{
                        width: particle.size,
                        height: particle.size,
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                    }}
                    animate={{
                        y: [-20, 20, -20],
                        x: [-10, 10, -10],
                        opacity: [0.2, 0.6, 0.2],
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

            {/* Main content container */}
            <motion.div
                className="relative z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                {/* Logo with breathing animation and glass container */}
                <motion.div
                    className="relative p-8 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
                    animate={{
                        boxShadow: [
                            '0 0 40px rgba(20, 184, 166, 0.2)',
                            '0 0 80px rgba(6, 182, 212, 0.4)',
                            '0 0 40px rgba(20, 184, 166, 0.2)',
                        ],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <motion.img
                        src="/logo.png"
                        alt="Sattva Logo"
                        className="w-32 h-32 md:w-40 md:h-40 rounded-full"
                        animate={{
                            scale: [1, 1.05, 1],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>

                {/* Magical rotating rings */}
                <motion.div
                    className="absolute inset-0 -m-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle
                            cx="50" cy="50" r="48"
                            fill="none"
                            stroke="url(#ring1)"
                            strokeWidth="0.5"
                            strokeDasharray="20 10"
                            className="opacity-40"
                        />
                        <defs>
                            <linearGradient id="ring1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#14b8a6" />
                                <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                    </svg>
                </motion.div>
            </motion.div>

            {/* Text section */}
            <motion.div
                className="mt-12 text-center relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
            >
                <div className="relative inline-block">
                    <motion.h1
                        className="font-display text-5xl md:text-6xl font-extrabold tracking-tighter text-white"
                        style={{ textShadow: '0 0 20px rgba(255,255,255,0.2)' }}
                    >
                        Sattva
                    </motion.h1>
                    <motion.div
                        className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent"
                        animate={{
                            opacity: [0.3, 1, 0.3],
                            scaleX: [0.8, 1, 0.8],
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                <motion.p
                    className="mt-4 text-lg font-light tracking-[0.2em] uppercase text-teal-400/80"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                    We care your Cure
                </motion.p>
            </motion.div>

            {/* Premium Loading Progress */}
            <div className="mt-16 w-48 h-[2px] bg-white/5 relative overflow-hidden rounded-full">
                <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-teal-400 to-cyan-500"
                    animate={{
                        left: ['-100%', '200%'],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{ width: '40%' }}
                />
            </div>

            {/* Bottom message */}
            <motion.p
                className="mt-8 text-xs font-light tracking-widest text-white/30 uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                Protocol Initialized • Synchronizing Wellness
            </motion.p>
        </div>
    );
}
