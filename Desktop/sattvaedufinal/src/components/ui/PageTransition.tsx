import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageTransitionProps {
    children: ReactNode;
}

const pageVariants = {
    initial: {
        opacity: 0,
        scale: 0.92,
        y: 60,
        filter: 'blur(10px)',
        rotateX: 5,
    },
    animate: {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'blur(0px)',
        rotateX: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1], // Custom bezier for smooth feel
            staggerChildren: 0.1,
        },
    },
    exit: {
        opacity: 0,
        scale: 1.05,
        y: -40,
        filter: 'blur(8px)',
        rotateX: -3,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function PageTransition({ children }: PageTransitionProps) {
    return (
        <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            className="min-h-screen"
            style={{
                perspective: '1200px',
                transformStyle: 'preserve-3d',
            }}
        >
            {/* Magical glow overlay during transition */}
            <motion.div
                className="fixed inset-0 pointer-events-none z-50"
                initial={{ opacity: 0.5, background: 'radial-gradient(circle at 50% 50%, rgba(13, 148, 136, 0.3) 0%, transparent 70%)' }}
                animate={{ opacity: 0, background: 'radial-gradient(circle at 50% 50%, rgba(13, 148, 136, 0) 0%, transparent 70%)' }}
                exit={{ opacity: 0.3, background: 'radial-gradient(circle at 50% 50%, rgba(13, 148, 136, 0.2) 0%, transparent 70%)' }}
                transition={{ duration: 0.8 }}
            />
            {children}
        </motion.div>
    );
}

