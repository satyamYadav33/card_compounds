import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
    const sectionRef = useRef(null);
    const lineRef = useRef(null);

    const steps = [
        {
            number: '01',
            title: 'Connect',
            description:
                'Link any wallet — hardware, hot, or multi-sig. ChainPulse indexes your positions across every chain in under 60 seconds.',
        },
        {
            number: '02',
            title: 'Monitor',
            description:
                'Real-time PnL, gas breakdowns, and on-chain signals stream into your command center. No refresh. No delay.',
        },
        {
            number: '03',
            title: 'React',
            description:
                'Smart alerts for whale moves, price thresholds, and liquidation risks fire before the crowd knows what happened.',
        },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stagger step cards
            gsap.fromTo(
                '.step-card',
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                    },
                }
            );

            // Animate SVG connecting line
            if (lineRef.current) {
                const line = lineRef.current;
                const length = line.getTotalLength();
                line.style.strokeDasharray = length;
                line.style.strokeDashoffset = length;

                gsap.to(line, {
                    strokeDashoffset: 0,
                    duration: 1.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 60%',
                    },
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="how-it-works" ref={sectionRef} className="section-padding max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-20">
                <span className="font-mono text-xs text-acid tracking-widest uppercase mb-3 block">
                    Protocol
                </span>
                <h2
                    className="font-display font-bold text-ghost leading-tight"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
                >
                    Three steps to{' '}
                    <span className="font-drama italic gradient-text">total visibility</span>
                </h2>
            </div>

            <div className="relative">
                {/* SVG connecting line — desktop only */}
                <svg
                    className="absolute top-1/2 left-0 w-full h-4 -translate-y-1/2 hidden md:block pointer-events-none"
                    preserveAspectRatio="none"
                    viewBox="0 0 1000 10"
                >
                    <line
                        ref={lineRef}
                        x1="80"
                        y1="5"
                        x2="920"
                        y2="5"
                        stroke="#C8F400"
                        strokeWidth="1"
                        strokeDasharray="8 4"
                        opacity="0.3"
                    />
                </svg>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative z-10">
                    {steps.map((step, i) => (
                        <div key={step.number} className="step-card text-center md:text-left">
                            <div className="inline-block mb-4">
                                <span
                                    className="font-mono text-acid font-bold leading-none"
                                    style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', opacity: 0.2 }}
                                >
                                    {step.number}
                                </span>
                            </div>
                            <h3 className="font-display font-bold text-ghost text-xl mb-3">
                                {step.title}
                            </h3>
                            <p className="font-display text-muted text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
                                {step.description}
                            </p>
                            {i < steps.length - 1 && (
                                <div className="md:hidden flex justify-center mt-6">
                                    <div className="w-px h-10 bg-gradient-to-b from-acid/30 to-transparent" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
