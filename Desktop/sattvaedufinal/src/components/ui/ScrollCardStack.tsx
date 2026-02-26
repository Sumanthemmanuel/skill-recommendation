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

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 25,
        restDelta: 0.001
    });

    return (
        <section
            ref={containerRef}
            className="relative bg-gradient-to-b from-black via-gray-900 to-black"
            style={{ height: `${(totalCards + 1) * 100}vh` }}
        >
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Ambient glow */}
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.15) 0%, transparent 70%)' }}
                    />
                </div>

                {/* Cards — one visible at a time */}
                <div className="relative w-full max-w-sm sm:max-w-md mx-auto px-6" style={{ aspectRatio: '3/4' }}>
                    {cards.map((card, index) => (
                        <SingleCard
                            key={index}
                            card={card}
                            index={index}
                            totalCards={totalCards}
                            progress={smoothProgress}
                        />
                    ))}
                </div>

                {/* Scroll hint */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    style={{ opacity: useTransform(smoothProgress, [0, 0.15], [1, 0]) }}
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
                <div className="absolute right-6 sm:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                    {cards.map((_, index) => (
                        <ProgressDot key={index} index={index} totalCards={totalCards} progress={smoothProgress} />
                    ))}
                </div>

                {/* Card counter */}
                <CardCounter progress={smoothProgress} totalCards={totalCards} />
            </div>
        </section>
    );
}

/* ---------- Single Card ---------- */
interface SingleCardProps {
    card: CardData;
    index: number;
    totalCards: number;
    progress: ReturnType<typeof useSpring>;
}

function SingleCard({ card, index, totalCards, progress }: SingleCardProps) {
    const seg = 1 / totalCards;
    const start = index * seg;
    const end = (index + 1) * seg;
    const mid = (start + end) / 2;

    // First card starts fully visible; others fade in
    const isFirst = index === 0;
    const isLast = index === totalCards - 1;

    const opacity = useTransform(progress,
        isFirst
            ? [0, mid, end - seg * 0.15, end]
            : isLast
                ? [start, start + seg * 0.15, mid, 1]
                : [start, start + seg * 0.15, mid, end - seg * 0.15, end],
        isFirst
            ? [1, 1, 1, 0]
            : isLast
                ? [0, 1, 1, 1]
                : [0, 1, 1, 1, 0]
    );
    const scale = useTransform(progress,
        isFirst
            ? [0, mid, end]
            : [start, start + seg * 0.2, mid, end - seg * 0.2, end],
        isFirst
            ? [1, 1, 0.9]
            : [0.85, 1, 1, 1, 0.85]
    );
    const y = useTransform(progress,
        isFirst
            ? [0, mid, end]
            : [start, start + seg * 0.25, mid, end - seg * 0.25, end],
        isFirst
            ? [0, 0, -60]
            : [60, 0, 0, 0, -60]
    );
    const rotateY = useTransform(progress,
        [start, mid, end],
        [-3, 0, 3]
    );
    const zIndex = useTransform(progress, (p) =>
        Math.abs(p - mid) < seg * 0.5 ? 10 : 1
    );

    return (
        <motion.div
            className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
            style={{ opacity, scale, y, rotateY, zIndex, transformPerspective: 1200 }}
        >
            <img src={card.src} alt={card.alt} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-white/20 ring-inset" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-white/90 text-sm sm:text-base font-medium leading-relaxed drop-shadow-lg">
                    {card.alt}
                </p>
            </div>
        </motion.div>
    );
}

/* ---------- Progress Dot ---------- */
interface ProgressDotProps {
    index: number;
    totalCards: number;
    progress: ReturnType<typeof useSpring>;
}

function ProgressDot({ index, totalCards, progress }: ProgressDotProps) {
    const mid = (index + 0.5) / totalCards;
    const threshold = 1 / (totalCards * 2);

    const dotScale = useTransform(progress, (p) => Math.abs(p - mid) < threshold ? 1.8 : 1);
    const dotOpacity = useTransform(progress, (p) => Math.abs(p - mid) < threshold ? 1 : 0.3);
    const bgColor = useTransform(progress, (p) =>
        Math.abs(p - mid) < threshold ? 'rgb(45,212,191)' : 'rgba(255,255,255,0.3)'
    );

    return (
        <motion.div
            className="w-2.5 h-2.5 rounded-full"
            style={{ scale: dotScale, opacity: dotOpacity, backgroundColor: bgColor }}
        />
    );
}

/* ---------- Card Counter ---------- */
interface CardCounterProps {
    progress: ReturnType<typeof useSpring>;
    totalCards: number;
}

function CardCounter({ progress, totalCards }: CardCounterProps) {
    const currentCard = useTransform(progress, (p) =>
        Math.min(Math.max(Math.round(p * totalCards), 1), totalCards)
    );

    return (
        <motion.div
            className="absolute bottom-8 right-6 sm:right-8 text-white/40 font-mono text-sm tracking-widest"
            style={{ opacity: useTransform(progress, [0, 0.05], [0, 1]) }}
        >
            <motion.span className="text-teal-400 font-bold">{currentCard}</motion.span>
            <span> / {totalCards}</span>
        </motion.div>
    );
}
