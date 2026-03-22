import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ModernParallaxProps {
    title: string;
    subtitle: string;
    themeColor: string;
}

const ModernParallax: React.FC<ModernParallaxProps> = ({ title, subtitle, themeColor }) => {
    const { scrollYProgress } = useScroll();

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

    return (
        <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
            <motion.div
                style={{ y: y1, opacity, scale }}
                className="text-center z-10 px-6"
            >
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="text-6xl md:text-8xl font-bold font-display mb-6 tracking-tight text-gray-900">
                        {title.split(' ').map((word, i) => (
                            <span key={i} className="inline-block mr-4 last:mr-0">
                                {word}
                            </span>
                        ))}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                        {subtitle}
                    </p>
                </motion.div>
            </motion.div>

            {/* Background Magic Blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-20 -left-20 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    style={{ backgroundColor: themeColor }}
                />
                <motion.div
                    animate={{
                        x: [0, -100, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 -right-20 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    style={{ backgroundColor: "#3B82F6" }}
                />
            </div>
        </div>
    );
};

export default ModernParallax;
