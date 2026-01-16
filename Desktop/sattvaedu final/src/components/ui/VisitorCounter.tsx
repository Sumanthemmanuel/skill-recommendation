import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { subscribeToVisitorCount, incrementVisitorCount } from '../../lib/visitorService';
import { isRealtimeDatabaseConfigured } from '../../lib/firebase';

// Fallback count when Firebase is not configured
const FALLBACK_COUNT = 150;

export default function VisitorCounter() {
    const { t } = useTranslation();
    const [count, setCount] = useState<number | null>(null);
    const [_isConfigured, setIsConfigured] = useState(true);
    const [_isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check if database is configured
        if (!isRealtimeDatabaseConfigured()) {
            setIsConfigured(false);
            setCount(FALLBACK_COUNT); // Show fallback count
            setIsLoading(false);
            return;
        }

        let unsubscribe: (() => void) | null = null;

        // Async function to handle visitor counting
        const initializeCounter = async () => {
            try {
                // Increment count for this visit (awaited for proper order)
                await incrementVisitorCount();
            } catch (error) {
                console.warn('Failed to increment visitor count:', error);
            }

            // Subscribe to real-time updates after increment completes
            unsubscribe = subscribeToVisitorCount((newCount) => {
                setCount(newCount);
                setIsLoading(false);
            });

            // Timeout fallback in case Firebase takes too long
            setTimeout(() => {
                if (count === null) {
                    setCount(FALLBACK_COUNT);
                    setIsLoading(false);
                }
            }, 5000);
        };

        initializeCounter();

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

    // Show loading state or actual count
    const displayCount = count ?? FALLBACK_COUNT;

    // Format number with commas
    const formattedCount = displayCount.toLocaleString();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6"
        >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                {/* Animated pulse indicator */}
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>

                {/* Icon */}
                <span className="material-icons text-primary text-lg">visibility</span>

                {/* Counter display */}
                <div className="flex items-center gap-2">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={count}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className="text-white font-bold text-lg tabular-nums"
                        >
                            {formattedCount}
                        </motion.span>
                    </AnimatePresence>
                    <span className="text-white/70 text-sm font-medium">
                        {t('home.visitorCount')}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
