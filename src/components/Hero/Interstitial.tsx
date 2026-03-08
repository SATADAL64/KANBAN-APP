import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Interstitial.css';

const QUOTE_LINES = [
    'Stop planning.',
    'Start shipping.',
];

const STATS = [
    { value: '10x', label: 'Faster Workflow' },
    { value: '0', label: 'Friction' },
    { value: '∞', label: 'Possibilities' },
];

export default function Interstitial() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
    const statsRef = useRef<HTMLDivElement>(null);
    const dividerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ctx: gsap.Context;

        async function animate() {
            try {
                const { ScrollTrigger } = await import('gsap/ScrollTrigger');
                gsap.registerPlugin(ScrollTrigger);
            } catch { /* already registered */ }

            ctx = gsap.context(() => {
                // Divider line expands
                gsap.fromTo(dividerRef.current,
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );

                // Quote lines reveal — character by character
                lineRefs.current.forEach((line, i) => {
                    if (!line) return;
                    const chars = line.querySelectorAll('.interstitial__char');
                    gsap.fromTo(chars,
                        { opacity: 0, y: 60, rotateX: -90 },
                        {
                            opacity: 1,
                            y: 0,
                            rotateX: 0,
                            duration: 0.6,
                            stagger: 0.02,
                            ease: 'power4.out',
                            scrollTrigger: {
                                trigger: line,
                                start: 'top 85%',
                                toggleActions: 'play none none reverse',
                            },
                            delay: i * 0.15,
                        }
                    );
                });

                // Stats counter
                if (statsRef.current) {
                    const statItems = statsRef.current.querySelectorAll('.interstitial__stat');
                    gsap.fromTo(statItems,
                        { opacity: 0, y: 30 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.6,
                            stagger: 0.12,
                            ease: 'power3.out',
                            scrollTrigger: {
                                trigger: statsRef.current,
                                start: 'top 85%',
                                toggleActions: 'play none none reverse',
                            },
                        }
                    );
                }
            }, sectionRef);
        }

        animate();
        return () => { if (ctx) ctx.revert(); };
    }, []);

    return (
        <section className="interstitial" ref={sectionRef}>
            <div className="interstitial__divider" ref={dividerRef} />

            <div className="interstitial__quote">
                {QUOTE_LINES.map((line, i) => (
                    <div
                        key={i}
                        className="interstitial__line"
                        ref={el => { lineRefs.current[i] = el; }}
                        style={{ perspective: '600px' }}
                    >
                        {line.split('').map((char, j) => (
                            <span
                                key={j}
                                className="interstitial__char"
                                style={{ display: 'inline-block' }}
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        ))}
                    </div>
                ))}
            </div>

            <div className="interstitial__stats" ref={statsRef}>
                {STATS.map((stat, i) => (
                    <div key={i} className="interstitial__stat">
                        <span className="interstitial__stat-value">{stat.value}</span>
                        <span className="interstitial__stat-label">{stat.label}</span>
                    </div>
                ))}
            </div>

            <div className="interstitial__divider interstitial__divider--bottom" />

            <span className="interstitial__credit">by SRMITE with ♥</span>
        </section>
    );
}
