import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CardData {
    src: string;
    alt: string;
}

interface ScrollCardStackProps {
    cards: CardData[];
}

export default function ScrollCardStack({ cards }: ScrollCardStackProps) {
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState(1); // 1 = forward, -1 = back
    const total = cards.length;

    // Auto-advance every 4 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setActive((prev) => (prev + 1) % total);
        }, 4000);
        return () => clearInterval(timer);
    }, [total]);

    const goTo = useCallback((idx: number) => {
        setDirection(idx > active ? 1 : -1);
        setActive(idx);
    }, [active]);

    const goNext = useCallback(() => {
        setDirection(1);
        setActive((prev) => (prev + 1) % total);
    }, [total]);

    const goPrev = useCallback(() => {
        setDirection(-1);
        setActive((prev) => (prev - 1 + total) % total);
    }, [total]);

    // Slide animation variants
    const slideVariants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 300 : -300,
            opacity: 0,
            scale: 0.92,
            rotateY: dir > 0 ? 8 : -8,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            rotateY: 0,
        },
        exit: (dir: number) => ({
            x: dir > 0 ? -300 : 300,
            opacity: 0,
            scale: 0.92,
            rotateY: dir > 0 ? -8 : 8,
        }),
    };

    return (
        <section className="relative py-16 sm:py-24 bg-gradient-to-b from-black via-gray-950 to-gray-950 overflow-hidden">
            {/* Ambient liquid glow */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-teal-500/8 blur-[120px]" />
                <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[100px]" />
            </div>

            {/* Section header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12 sm:mb-16 relative z-10 px-6"
            >
                <span className="text-teal-400/60 text-xs font-black tracking-[0.4em] uppercase">Healing Words</span>
                <h2 className="text-3xl sm:text-5xl font-black text-white mt-3 tracking-tight">
                    Words That <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">Heal</span>
                </h2>
            </motion.div>

            {/* Carousel Container */}
            <div className="relative z-10 max-w-lg mx-auto px-6">
                {/* Main card with liquid glass frame */}
                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden"
                    style={{ perspective: 1200 }}
                >
                    {/* Liquid glass border */}
                    <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-br from-white/20 via-white/5 to-white/15 z-20 pointer-events-none" />
                    <div className="absolute inset-0 rounded-[2rem] shadow-[0_0_60px_rgba(20,184,166,0.12)] z-20 pointer-events-none" />

                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={active}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 250, damping: 30 },
                                opacity: { duration: 0.35 },
                                scale: { duration: 0.4 },
                                rotateY: { duration: 0.5 },
                            }}
                            className="absolute inset-0"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <img
                                src={cards[active].src}
                                alt={cards[active].alt}
                                className="w-full h-full object-cover"
                                draggable={false}
                            />

                            {/* Gradient overlays for glass depth */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />

                            {/* Inner glass reflection */}
                            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/8 to-transparent" />

                            {/* Quote text */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, duration: 0.5 }}
                                    className="text-white text-base sm:text-lg font-semibold leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                                >
                                    "{cards[active].alt}"
                                </motion.p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Nav arrows — liquid glass buttons */}
                    <button
                        onClick={goPrev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/20 hover:text-white transition-all duration-300 shadow-lg"
                        aria-label="Previous"
                    >
                        <span className="material-icons text-lg">chevron_left</span>
                    </button>
                    <button
                        onClick={goNext}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/20 hover:text-white transition-all duration-300 shadow-lg"
                        aria-label="Next"
                    >
                        <span className="material-icons text-lg">chevron_right</span>
                    </button>
                </div>

                {/* Liquid Glass Dots */}
                <div className="flex justify-center gap-2.5 mt-6">
                    {cards.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => goTo(idx)}
                            className={`transition-all duration-500 rounded-full ${idx === active
                                    ? 'w-8 h-2.5 bg-gradient-to-r from-teal-400 to-emerald-400 shadow-[0_0_12px_rgba(20,184,166,0.5)]'
                                    : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40 backdrop-blur-sm'
                                }`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>

                {/* Card counter */}
                <div className="flex justify-center mt-4">
                    <span className="text-xs font-mono text-white/30 tracking-widest">
                        <span className="text-teal-400/70 font-bold">{String(active + 1).padStart(2, '0')}</span>
                        {' / '}
                        {String(total).padStart(2, '0')}
                    </span>
                </div>
            </div>
        </section>
    );
}
