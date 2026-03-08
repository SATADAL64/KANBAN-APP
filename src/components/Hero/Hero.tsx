import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

let scrollTriggerRegistered = false;
async function ensureScrollTrigger() {
    if (scrollTriggerRegistered) return;
    try {
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);
        scrollTriggerRegistered = true;
    } catch (e) {
        console.warn('ScrollTrigger registration failed:', e);
    }
}

const FLOAT_CARDS = [
    { title: 'Design System', label: 'High Priority', color: '#ef4444' },
    { title: 'API Integration', label: 'In Progress', color: '#fbbf24' },
    { title: 'Launch Prep', label: 'Todo', color: '#4ade80' },
    { title: 'QA Testing', label: 'Medium', color: '#fbbf24' },
];

interface HeroProps {
    onScrollToBoard: () => void;
}

export default function Hero({ onScrollToBoard }: HeroProps) {
    const heroRef = useRef<HTMLDivElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLButtonElement>(null);
    const ctaWrapRef = useRef<HTMLDivElement>(null);
    const ctaGlowRef = useRef<HTMLDivElement>(null);
    const scrollIndicatorRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ctx: gsap.Context;

        async function animate() {
            await ensureScrollTrigger();

            ctx = gsap.context(() => {
                // === DRAMATIC TEXT SPLIT REVEAL ===
                // Each character animates individually with staggered 3D rotation
                const chars = headlineRef.current?.querySelectorAll('.hero__char');
                if (chars) {
                    gsap.fromTo(chars,
                        {
                            opacity: 0,
                            y: 80,
                            rotateX: -90,
                            scale: 0.8,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            rotateX: 0,
                            scale: 1,
                            duration: 0.8,
                            stagger: 0.015,
                            ease: 'power4.out',
                            delay: 0.2,
                        }
                    );
                }

                // Word wrapper clip reveal
                const wordWrappers = headlineRef.current?.querySelectorAll('.hero__word-wrap');
                if (wordWrappers) {
                    gsap.fromTo(wordWrappers,
                        { clipPath: 'inset(100% 0% 0% 0%)' },
                        {
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 0.8,
                            stagger: 0.06,
                            ease: 'power4.out',
                            delay: 0.15,
                        }
                    );
                }

                // Sub text fade in with slight blur
                gsap.fromTo(subRef.current,
                    { opacity: 0, y: 25, filter: 'blur(8px)' },
                    {
                        opacity: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        duration: 1,
                        delay: 0.8,
                        ease: 'power3.out',
                    }
                );

                // CTA wrapper fade in
                gsap.fromTo(ctaWrapRef.current,
                    { opacity: 0, y: 25 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: 1.0,
                        ease: 'power3.out',
                    }
                );

                // Scroll indicator
                gsap.to(scrollIndicatorRef.current, {
                    opacity: 1,
                    duration: 0.6,
                    delay: 1.3,
                });

                // Floating cards stagger in with rotation
                cardsRef.current.forEach((card, i) => {
                    if (!card) return;
                    gsap.fromTo(card,
                        { opacity: 0, y: 40, rotate: i % 2 === 0 ? -3 : 3 },
                        {
                            opacity: 0.6,
                            y: 0,
                            rotate: 0,
                            duration: 0.9,
                            delay: 0.5 + i * 0.12,
                            ease: 'power3.out',
                        }
                    );
                });

                // === SCROLL-LINKED PARALLAX ===
                cardsRef.current.forEach((card, i) => {
                    if (!card) return;
                    gsap.to(card, {
                        y: (i % 2 === 0 ? -120 : 100),
                        rotate: i % 2 === 0 ? -5 : 5,
                        opacity: 0,
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: 'top top',
                            end: 'bottom top',
                            scrub: 1.2,
                        },
                    });
                });

                // Grid parallax
                gsap.to(gridRef.current, {
                    y: -120,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 1,
                    },
                });

                // Text items fade on scroll
                gsap.to(headlineRef.current, {
                    scale: 0.85,
                    opacity: 0,
                    filter: 'blur(4px)',
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: '15% top',
                        end: '45% top',
                        scrub: 1,
                    },
                });

                gsap.to(subRef.current, {
                    opacity: 0,
                    y: -30,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: '10% top',
                        end: '35% top',
                        scrub: 1,
                    },
                });

                gsap.to(ctaWrapRef.current, {
                    opacity: 0,
                    y: -30,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: '10% top',
                        end: '35% top',
                        scrub: 1,
                    },
                });
            }, heroRef);
        }

        animate();
        return () => { if (ctx) ctx.revert(); };
    }, []);

    // === MAGNETIC BUTTON ===
    const handleMagneticMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const wrap = ctaWrapRef.current;
        const btn = ctaRef.current;
        const glow = ctaGlowRef.current;
        if (!wrap || !btn || !glow) return;

        const rect = wrap.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Wrapper moves towards cursor (magnetic pull)
        gsap.to(btn, {
            x: x * 0.35,
            y: y * 0.35,
            duration: 0.4,
            ease: 'power3.out',
        });

        // Glow follows more loosely
        gsap.to(glow, {
            x: x * 0.15,
            y: y * 0.15,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
        });
    };

    const handleMagneticLeave = () => {
        const btn = ctaRef.current;
        const glow = ctaGlowRef.current;
        if (!btn || !glow) return;

        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: 'elastic.out(1, 0.4)',
        });

        gsap.to(glow, {
            x: 0,
            y: 0,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.out',
        });
    };

    // Split headline into words, then chars
    const headlineText = 'Organize at the Speed of Thought';

    return (
        <section className="hero" ref={heroRef}>
            <div className="hero__sticky">
                <div className="hero__grain" />
                <div className="hero__grid" ref={gridRef} />

                <div className="hero__floating-cards">
                    {FLOAT_CARDS.map((card, i) => (
                        <div
                            key={i}
                            className={`hero__float-card hero__float-card--${i + 1}`}
                            ref={el => { cardsRef.current[i] = el; }}
                        >
                            <div className="hero__float-card-title">{card.title}</div>
                            <div className="hero__float-card-meta">
                                <span className="hero__float-card-dot" style={{ background: card.color }} />
                                {card.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="hero__content">
                    <h1 className="hero__headline" ref={headlineRef}>
                        {headlineText.split(' ').map((word, wi) => (
                            <span key={wi} className="hero__word-wrap">
                                <span className="hero__word">
                                    {word.split('').map((char, ci) => (
                                        <span key={ci} className="hero__char">{char}</span>
                                    ))}
                                </span>
                                {wi < headlineText.split(' ').length - 1 && (
                                    <span className="hero__char">&nbsp;</span>
                                )}
                            </span>
                        ))}
                    </h1>

                    <p className="hero__sub" ref={subRef}>
                        A premium Kanban workspace designed for speed, clarity, and creative flow.
                        Drag, organize, and ship — with zero friction.
                    </p>

                    {/* Magnetic button wrapper — larger hover zone */}
                    <div
                        className="hero__cta-zone"
                        ref={ctaWrapRef}
                        onMouseMove={handleMagneticMove}
                        onMouseLeave={handleMagneticLeave}
                    >
                        <div className="hero__cta-glow" ref={ctaGlowRef} />
                        <button
                            className="hero__cta"
                            ref={ctaRef}
                            onClick={onScrollToBoard}
                        >
                            <span>Start Managing</span>
                            <span className="hero__cta-arrow">↓</span>
                        </button>
                    </div>
                </div>

                <div className="hero__scroll-indicator" ref={scrollIndicatorRef}>
                    <span>Scroll</span>
                    <div className="hero__scroll-line" />
                </div>
            </div>
        </section>
    );
}
