import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface CardData {
    src: string;
    alt: string;
}

interface ScrollCardStackProps {
    cards: CardData[];
}

export default function ScrollCardStack({ cards }: ScrollCardStackProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const totalCards = cards.length;

    // Track scroll progress within the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth the scroll progress for luxurious feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section
            ref={containerRef}
            className="relative bg-gradient-to-b from-black via-gray-900 to-black"
            style={{ height: `${(totalCards + 1) * 100}vh` }}
        >
            {/* Sticky container for cards */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Ambient glow background */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(20, 184, 166, 0.15) 0%, transparent 70%)',
                        }}
                    />
                </div>

                {/* Card stack */}
                <div className="relative w-full max-w-lg aspect-[3/4] mx-auto px-6">
                    {cards.map((card, index) => (
                        <ScrollCard
                            key={index}
                            card={card}
                            index={index}
                            totalCards={totalCards}
                            progress={smoothProgress}
                        />
                    ))}
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    style={{ opacity: useTransform(smoothProgress, [0, 0.2], [1, 0]) }}
                >
                    <span className="text-white/50 text-sm tracking-widest uppercase">Scroll</span>
                    <motion.div
                        className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <motion.div
                            className="w-1.5 h-1.5 bg-teal-400 rounded-full"
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </motion.div>
                </motion.div>

                {/* Progress dots */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                    {cards.map((_, index) => (
                        <ProgressDot
                            key={index}
                            index={index}
                            totalCards={totalCards}
                            progress={smoothProgress}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

interface ScrollCardProps {
    card: CardData;
    index: number;
    totalCards: number;
    progress: ReturnType<typeof useSpring>;
}

function ScrollCard({ card, index, totalCards, progress }: ScrollCardProps) {
    // Calculate the scroll range for this card
    const cardStart = index / totalCards;
    const cardEnd = (index + 1) / totalCards;
    const cardMid = (cardStart + cardEnd) / 2;

    // Scale: starts small (0.7), becomes full (1) when active, then shrinks slightly as it exits
    const scale = useTransform(
        progress,
        [cardStart - 0.1, cardStart, cardMid, cardEnd, cardEnd + 0.1],
        [0.7, 0.85, 1, 0.95, 0.8]
    );

    // Y position: starts below, comes to center, then moves up
    const y = useTransform(
        progress,
        [cardStart - 0.1, cardStart, cardMid, cardEnd, cardEnd + 0.1],
        [150, 50, 0, -50, -150]
    );

    // Opacity: faded when inactive, full when active
    const opacity = useTransform(
        progress,
        [cardStart - 0.1, cardStart, cardMid, cardEnd, cardEnd + 0.1],
        [0.3, 0.6, 1, 0.6, 0.3]
    );

    // Z-index simulation via brightness and blur
    const blur = useTransform(
        progress,
        [cardStart, cardMid, cardEnd],
        [4, 0, 4]
    );

    // rotateX for 3D depth effect
    const rotateX = useTransform(
        progress,
        [cardStart - 0.1, cardStart, cardMid, cardEnd, cardEnd + 0.1],
        [15, 8, 0, -8, -15]
    );

    // Dynamic z-index based on how close to active
    const zIndex = useTransform(progress, (p) => {
        const distance = Math.abs(p - cardMid);
        return Math.round((1 - distance) * 10);
    });

    return (
        <motion.div
            className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
            style={{
                scale,
                y,
                opacity,
                rotateX,
                zIndex,
                filter: useTransform(blur, (b) => `blur(${b}px)`),
                transformPerspective: 1200,
                transformStyle: 'preserve-3d',
            }}
        >
            {/* Card content */}
            <div className="relative w-full h-full">
                <img
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-full object-cover"
                />

                {/* Gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-white/20 ring-inset" />
            </div>
        </motion.div>
    );
}

interface ProgressDotProps {
    index: number;
    totalCards: number;
    progress: ReturnType<typeof useSpring>;
}

function ProgressDot({ index, totalCards, progress }: ProgressDotProps) {
    const cardMid = (index + 0.5) / totalCards;

    const isActive = useTransform(progress, (p) => {
        const distance = Math.abs(p - cardMid);
        return distance < 0.15;
    });

    const scale = useTransform(progress, (p) => {
        const distance = Math.abs(p - cardMid);
        return distance < 0.15 ? 1.5 : 1;
    });

    const opacity = useTransform(progress, (p) => {
        const distance = Math.abs(p - cardMid);
        return distance < 0.15 ? 1 : 0.4;
    });

    return (
        <motion.div
            className="w-2.5 h-2.5 rounded-full bg-teal-400 transition-colors duration-300"
            style={{
                scale,
                opacity,
                backgroundColor: useTransform(isActive, (active) =>
                    active ? 'rgb(45, 212, 191)' : 'rgba(255, 255, 255, 0.3)'
                ),
            }}
        />
    );
}
