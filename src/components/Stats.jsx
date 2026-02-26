import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
    const sectionRef = useRef(null);
    const counterRefs = useRef([]);

    const stats = [
        { value: 47000, suffix: '+', label: 'Wallets Tracked', prefix: '' },
        { value: 12, suffix: '', label: 'Chains Supported', prefix: '' },
        { value: 200, suffix: 'ms', label: 'Alert Latency', prefix: '<' },
        { value: 99.97, suffix: '%', label: 'Uptime', prefix: '', decimals: 2 },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            stats.forEach((stat, i) => {
                const el = counterRefs.current[i];
                if (!el) return;

                const obj = { val: 0 };
                gsap.to(obj, {
                    val: stat.value,
                    duration: 2,
                    ease: 'power2.out',
                    snap: stat.decimals ? { val: 0.01 } : { val: 1 },
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                    },
                    onUpdate: () => {
                        const formatted = stat.decimals
                            ? obj.val.toFixed(stat.decimals)
                            : Math.floor(obj.val).toLocaleString();
                        el.textContent = `${stat.prefix}${formatted}${stat.suffix}`;
                    },
                });
            });

            // Fade in section
            gsap.fromTo(
                '.stat-item',
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.1,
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

    return (
        <section id="stats" ref={sectionRef} className="section-padding">
            <div className="max-w-6xl mx-auto bg-panel-light rounded-[2rem] border border-white/5 p-8 md:p-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
                    {stats.map((stat, i) => (
                        <div key={stat.label} className="stat-item text-center">
                            <span
                                ref={(el) => (counterRefs.current[i] = el)}
                                className="font-display font-bold gradient-text block mb-2"
                                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
                            >
                                0
                            </span>
                            <span className="font-display text-muted text-xs md:text-sm font-medium tracking-wide">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
