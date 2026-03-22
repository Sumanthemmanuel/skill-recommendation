import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * HeroAnimation Component
 * 
 * A premium, modern hero section with Google/Apple-style animations.
 * Features:
 * - Staggered text fade-in animation
 * - Pill badge with slide + scale entrance effect
 * - Lottie animation inside pill (checkmark with sparkles)
 * - Micro-interaction hover effects
 * - Responsive design (desktop + mobile)
 */
const HeroAnimation = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const pillRef = useRef<HTMLSpanElement>(null);
    const lottieContainerRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (!containerRef.current || !headingRef.current || !pillRef.current) return;

        // Get all text elements for stagger animation
        const textElements = headingRef.current.querySelectorAll('.hero-text');

        // Create master timeline
        const tl = gsap.timeline({
            defaults: {
                ease: 'power3.out',
            }
        });

        // Initial states
        gsap.set(textElements, {
            opacity: 0,
            y: 30,
            filter: 'blur(8px)'
        });

        gsap.set(pillRef.current, {
            opacity: 0,
            scale: 0.6,
            x: -20,
            filter: 'blur(4px)'
        });

        // Animate text elements with stagger
        tl.to(textElements, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out'
        });

        // Animate pill with slight overlap
        tl.to(pillRef.current, {
            opacity: 1,
            scale: 1,
            x: 0,
            filter: 'blur(0px)',
            duration: 0.7,
            ease: 'back.out(1.4)'
        }, '-=0.5');

        // Load and play Lottie animation after pill appears
        const loadLottie = async () => {
            if (!lottieContainerRef.current) return;

            try {
                const lottie = await import('lottie-web');
                const animation = lottie.default.loadAnimation({
                    container: lottieContainerRef.current,
                    renderer: 'svg',
                    loop: false,
                    autoplay: false,
                    path: '/animations/checkmark.json'
                });

                // Play animation after pill entrance
                setTimeout(() => {
                    animation.play();
                }, 700);
            } catch (error) {
                console.log('Lottie animation failed to load:', error);
            }
        };

        loadLottie();

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <section
            ref={containerRef}
            className="hero-section"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #FAFAFA 0%, #FFFFFF 50%, #F5F5F5 100%)',
                padding: '2rem',
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            {/* Subtle background elements */}
            <div
                style={{
                    position: 'absolute',
                    top: '10%',
                    right: '15%',
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(248, 113, 113, 0.08) 0%, transparent 70%)',
                    borderRadius: '50%',
                    pointerEvents: 'none'
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    bottom: '20%',
                    left: '10%',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(220, 38, 38, 0.05) 0%, transparent 70%)',
                    borderRadius: '50%',
                    pointerEvents: 'none'
                }}
            />

            <div style={{ maxWidth: '1200px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <h1
                    ref={headingRef}
                    style={{
                        fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                        fontWeight: 700,
                        lineHeight: 1.15,
                        color: '#1a1a1a',
                        fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                        letterSpacing: '-0.03em',
                        margin: 0,
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.3em'
                    }}
                >
                    <span className="hero-text">Make</span>
                    <span className="hero-text">it</span>

                    {/* Pill badge with "yours" */}
                    <span
                        ref={pillRef}
                        className="hero-pill"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4em',
                            padding: '0.15em 0.6em',
                            background: 'linear-gradient(135deg, #F87171 0%, #DC2626 100%)',
                            borderRadius: '9999px',
                            color: '#FFFFFF',
                            boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3), 0 2px 8px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                            cursor: 'pointer',
                            transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
                            position: 'relative',
                            overflow: 'visible'
                        }}
                        onMouseEnter={(e) => {
                            gsap.to(e.currentTarget, {
                                scale: 1.05,
                                boxShadow: '0 8px 30px rgba(220, 38, 38, 0.4), 0 4px 12px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
                                duration: 0.3,
                                ease: 'power2.out'
                            });
                        }}
                        onMouseLeave={(e) => {
                            gsap.to(e.currentTarget, {
                                scale: 1,
                                boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3), 0 2px 8px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                                duration: 0.3,
                                ease: 'power2.out'
                            });
                        }}
                    >
                        {/* Lottie animation container */}
                        <span
                            ref={lottieContainerRef}
                            style={{
                                width: 'clamp(24px, 4vw, 36px)',
                                height: 'clamp(24px, 4vw, 36px)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}
                        />
                        <span style={{ position: 'relative', zIndex: 1 }}>yours</span>
                    </span>

                    <span className="hero-text">and</span>
                    <span className="hero-text">take</span>
                    <span className="hero-text">it</span>
                    <span className="hero-text">with</span>
                    <span className="hero-text">you</span>
                </h1>

                {/* Subtle tagline */}
                <p
                    className="hero-text"
                    style={{
                        marginTop: '2rem',
                        fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                        color: '#666666',
                        fontWeight: 400,
                        opacity: 0,
                        fontFamily: "'Inter', -apple-system, sans-serif",
                        letterSpacing: '0.01em'
                    }}
                >
                    Premium experience designed for you.
                </p>
            </div>

            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        .hero-pill::after {
          content: '';
          position: absolute;
          inset: -2px;
          background: linear-gradient(135deg, rgba(255,255,255,0.3), transparent, rgba(255,255,255,0.1));
          border-radius: inherit;
          pointer-events: none;
          z-index: 0;
        }

        @media (max-width: 768px) {
          .hero-section h1 {
            gap: 0.2em !important;
          }
        }
      `}</style>
        </section>
    );
};

export default HeroAnimation;
