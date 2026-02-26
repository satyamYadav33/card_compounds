import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
    const testimonials = [
        {
            quote:
                'I was running 6 tabs, 3 block explorers, and a spreadsheet before ChainPulse. Now I see everything — every wallet, every chain — in one feed. My reaction time went from minutes to seconds.',
            name: 'Marcus Chen',
            role: 'DeFi Trader',
            detail: '$380K+ portfolio across 7 chains',
        },
        {
            quote:
                'The liquidation alerts alone paid for a year of ChainPulse. I caught a cascading drop on my AAVE position 90 seconds before it would have hit. That is not a feature. That is insurance.',
            name: 'Samira Kovacs',
            role: 'Quantitative Analyst',
            detail: 'Former Jump Trading, now independent',
        },
        {
            quote:
                'Most portfolio trackers show you data. ChainPulse shows you signals. The difference is whether you are reading a history book or watching a live battlefield. I will never go back.',
            name: 'Dex Tanaka',
            role: 'NFT & Alt Trader',
            detail: '12 wallets, 4 chains, zero spreadsheets',
        },
    ];

    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const contentRef = useRef(null);

    const navigate = (dir) => {
        setDirection(dir);
        const next = dir === 1
            ? (current + 1) % testimonials.length
            : (current - 1 + testimonials.length) % testimonials.length;

        gsap.to(contentRef.current, {
            x: dir === 1 ? -60 : 60,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                setCurrent(next);
                gsap.fromTo(
                    contentRef.current,
                    { x: dir === 1 ? 60 : -60, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
                );
            },
        });
    };

    return (
        <section className="section-padding max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <span className="font-mono text-xs text-acid tracking-widest uppercase mb-3 block">
                    Signal Reports
                </span>
                <h2
                    className="font-display font-bold text-ghost leading-tight"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                >
                    Traders who switched{' '}
                    <span className="font-drama italic gradient-text">never looked back</span>
                </h2>
            </div>

            <div className="relative bg-panel rounded-[2rem] border border-white/5 p-8 md:p-12">
                {/* Quote icon */}
                <Quote
                    className="w-12 h-12 md:w-16 md:h-16 text-acid/15 absolute top-6 left-6 md:top-8 md:left-8"
                    strokeWidth={1}
                />

                <div ref={contentRef} className="text-center relative z-10">
                    <p className="font-display text-ghost text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                        &ldquo;{testimonials[current].quote}&rdquo;
                    </p>
                    <div>
                        <span className="font-display font-bold text-ghost text-sm block">
                            {testimonials[current].name}
                        </span>
                        <span className="font-display text-muted text-xs block mt-0.5">
                            {testimonials[current].role}
                        </span>
                        <span className="font-mono text-acid/60 text-[10px] block mt-1">
                            {testimonials[current].detail}
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-ghost hover:border-acid/30 transition-all duration-200"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex gap-2">
                        {testimonials.map((_, i) => (
                            <span
                                key={i}
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-acid w-4' : 'bg-white/15'
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={() => navigate(1)}
                        className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-ghost hover:border-acid/30 transition-all duration-200"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
