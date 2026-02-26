import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                sectionRef.current,
                { scale: 0.95, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    // Magnetic button effect
    useEffect(() => {
        const btn = sectionRef.current?.querySelector('.magnetic-btn');
        if (!btn) return;

        const move = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
        };
        const leave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        };

        btn.addEventListener('mousemove', move);
        btn.addEventListener('mouseleave', leave);
        return () => {
            btn.removeEventListener('mousemove', move);
            btn.removeEventListener('mouseleave', leave);
        };
    }, []);

    return (
        <section id="cta" ref={sectionRef} className="px-4 md:px-8 pb-8">
            <div
                className="max-w-6xl mx-auto rounded-[2.5rem] px-6 py-16 md:py-24 text-center relative overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #C8F400, #00FF87)',
                }}
            >
                {/* Subtle grid overlay */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(8,10,6,0.4) 1px, transparent 0)`,
                        backgroundSize: '24px 24px',
                    }}
                />

                <div className="relative z-10">
                    <h2
                        className="font-drama italic text-void leading-[1.1] mb-4"
                        style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
                    >
                        Stop flying blind.
                    </h2>
                    <p className="font-display text-void/70 text-sm md:text-base max-w-md mx-auto mb-8">
                        Connect your wallet and go live in 60 seconds. Every chain. Every signal. One pulse.
                    </p>
                    <button className="magnetic-btn !bg-void !text-ghost hover:!shadow-[0_0_40px_rgba(8,10,6,0.3)]">
                        Connect Wallet
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
