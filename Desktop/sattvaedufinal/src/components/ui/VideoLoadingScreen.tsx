import { motion } from 'framer-motion';

interface VideoLoadingScreenProps {
    message?: string;
}

export default function VideoLoadingScreen({ message = "Preparing your wellness journey..." }: VideoLoadingScreenProps) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black">

            {/* Full-screen video background with CSS fallback */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster="/loading-poster.jpg"
                className="absolute inset-0 w-full h-full object-cover bg-slate-900"
                style={{
                    // Scale up video slightly to cover any watermarks at edges
                    transform: 'scale(1.1)',
                    filter: 'brightness(0.7)'
                }}
            >
                <source src="/loading.mp4" type="video/mp4" />
            </video>

            {/* Dark overlay for better text visibility */}
            <div className="absolute inset-0 bg-black/30" />

            {/* Watermark cover - positioned at common watermark locations */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/60 to-transparent" />
            <div className="absolute bottom-4 right-4 w-40 h-16 bg-black/70 blur-xl" />

            {/* Main content overlay */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">

                {/* Logo with glow effect */}
                <motion.div
                    className="relative mb-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    {/* Outer glow */}
                    <motion.div
                        className="absolute inset-0 -m-4 rounded-full bg-teal-400/30 blur-2xl"
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Logo */}
                    <motion.img
                        src="/logo.png"
                        alt="Sattva Logo"
                        className="relative w-28 h-28 md:w-36 md:h-36 rounded-full shadow-2xl shadow-teal-500/50"
                        animate={{
                            scale: [1, 1.05, 1],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>

                {/* Title with animated gradient */}
                <motion.h1
                    className="font-display text-5xl md:text-7xl font-bold text-white drop-shadow-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    style={{
                        textShadow: '0 0 40px rgba(20, 184, 166, 0.5), 0 0 80px rgba(6, 182, 212, 0.3)',
                    }}
                >
                    Sattva
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    className="mt-3 text-xl md:text-2xl font-medium text-teal-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    style={{
                        textShadow: '0 0 20px rgba(20, 184, 166, 0.4)',
                    }}
                >
                    We care your Cure
                </motion.p>

                {/* Loading indicator */}
                <motion.div
                    className="mt-10 flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    {[0, 1, 2, 3, 4].map((i) => (
                        <motion.div
                            key={i}
                            className="w-3 h-3 rounded-full bg-gradient-to-br from-teal-300 to-cyan-400"
                            animate={{
                                y: [-10, 10, -10],
                                scale: [0.8, 1.3, 0.8],
                                opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                delay: i * 0.1,
                                ease: "easeInOut"
                            }}
                            style={{
                                boxShadow: '0 0 15px rgba(20, 184, 166, 0.6)',
                            }}
                        />
                    ))}
                </motion.div>

                {/* Bottom message */}
                <motion.p
                    className="mt-8 text-lg text-white/80"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <motion.span
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{
                            textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
                        }}
                    >
                        ✨ {message} ✨
                    </motion.span>
                </motion.p>
            </div>
        </div>
    );
}
