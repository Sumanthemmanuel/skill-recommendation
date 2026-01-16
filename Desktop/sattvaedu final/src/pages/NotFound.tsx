import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function NotFound() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Floating elements data
    const floatingElements = [
        { emoji: '🧘', delay: 0 },
        { emoji: '🌿', delay: 0.5 },
        { emoji: '💚', delay: 1 },
        { emoji: '✨', delay: 1.5 },
        { emoji: '🌸', delay: 2 },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center px-4 overflow-hidden relative">
            {/* Animated Background Blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute w-96 h-96 rounded-full bg-primary/20 blur-3xl"
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    style={{ top: '10%', left: '10%' }}
                />
                <motion.div
                    className="absolute w-80 h-80 rounded-full bg-secondary/20 blur-3xl"
                    animate={{
                        x: [0, -80, 0],
                        y: [0, 80, 0],
                        scale: [1.2, 1, 1.2],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    style={{ bottom: '10%', right: '10%' }}
                />
            </div>

            {/* Floating Emojis */}
            {floatingElements.map((item, index) => (
                <motion.div
                    key={index}
                    className="absolute text-4xl pointer-events-none"
                    initial={{ opacity: 0, y: 100 }}
                    animate={{
                        opacity: [0, 1, 1, 0],
                        y: [-20, -100, -200, -300],
                        x: [0, Math.sin(index) * 30, Math.cos(index) * 30, 0],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 6,
                        delay: item.delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        left: `${15 + index * 18}%`,
                        bottom: '10%',
                    }}
                >
                    {item.emoji}
                </motion.div>
            ))}

            {/* Main Content */}
            <div className="relative z-10 text-center max-w-2xl">
                {/* Animated 404 Number */}
                <motion.div
                    className="relative mb-8"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                >
                    {/* Glowing ring behind 404 */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="w-48 h-48 rounded-full border-4 border-dashed border-primary/30" />
                    </motion.div>

                    {/* The 404 text with parallax effect */}
                    <motion.h1
                        className="text-[150px] md:text-[200px] font-display font-black bg-gradient-to-br from-primary via-secondary to-primary bg-clip-text text-transparent leading-none"
                        style={{
                            textShadow: '0 20px 40px rgba(107, 154, 196, 0.3)',
                        }}
                        animate={{
                            x: (mousePosition.x - window.innerWidth / 2) * 0.02,
                            y: (mousePosition.y - window.innerHeight / 2) * 0.02,
                        }}
                        transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    >
                        404
                    </motion.h1>
                </motion.div>

                {/* Creative Message */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
                        Oops! You've wandered off the path 🧭
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                        Even in the journey of self-discovery, sometimes we take unexpected turns.
                        Let's guide you back to your wellness journey.
                    </p>
                </motion.div>

                {/* Animated Illustration */}
                <motion.div
                    className="mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <motion.div
                        className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm"
                        animate={{
                            y: [0, -15, 0],
                            rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <motion.span
                            className="text-6xl"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            🧘‍♀️
                        </motion.span>
                    </motion.div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
                >
                    <Link
                        to="/"
                        className="group px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1 inline-flex items-center justify-center gap-3"
                    >
                        <motion.span
                            className="material-icons"
                            animate={{ x: [-3, 3, -3] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            home
                        </motion.span>
                        Take Me Home
                    </Link>
                    <Link
                        to="/disclaimer"
                        className="group px-8 py-4 border-2 border-primary/50 text-primary hover:bg-primary/10 font-bold rounded-full transition-all duration-300 hover:-translate-y-1 inline-flex items-center justify-center gap-3"
                    >
                        <span className="material-icons">psychology</span>
                        Start Assessment
                    </Link>
                </motion.div>

                {/* Fun Tip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 inline-block"
                >
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                        <span className="material-icons text-lg text-primary">lightbulb</span>
                        <span>
                            <strong>Fun fact:</strong> Even getting lost is part of the journey!
                            <Link to="/contact" className="text-primary hover:underline ml-1">
                                Need help?
                            </Link>
                        </span>
                    </p>
                </motion.div>
            </div>

            {/* Bottom Wave Decoration */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                <svg viewBox="0 0 1440 120" className="w-full h-20 fill-primary/10">
                    <motion.path
                        d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                        animate={{
                            d: [
                                "M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z",
                                "M0,32L48,42.7C96,53,192,75,288,80C384,85,480,75,576,64C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z",
                            ]
                        }}
                        transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                    />
                </svg>
            </div>
        </div>
    );
}
