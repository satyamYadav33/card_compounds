import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Zap } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef(null);

    useEffect(() => {
        const hero = document.getElementById('hero');
        if (!hero) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setScrolled(!entry.isIntersecting);
            },
            { threshold: 0.1 }
        );
        observer.observe(hero);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const btns = navRef.current?.querySelectorAll('.magnetic-btn');
        if (!btns) return;

        const handlers = [];
        btns.forEach((el) => {
            const move = (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
            };
            const leave = () => {
                gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
            };
            el.addEventListener('mousemove', move);
            el.addEventListener('mouseleave', leave);
            handlers.push({ el, move, leave });
        });

        return () => {
            handlers.forEach(({ el, move, leave }) => {
                el.removeEventListener('mousemove', move);
                el.removeEventListener('mouseleave', leave);
            });
        };
    }, []);

    const navLinks = [
        { label: 'Features', href: '#features' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Pricing', href: '#stats' },
        { label: 'FAQ', href: '#faq' },
    ];

    return (
        <nav
            ref={navRef}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-[10000] px-2 py-2 rounded-pill flex items-center gap-1 transition-all duration-[400ms] ease-in-out ${scrolled
                    ? 'bg-void/70 backdrop-blur-xl border border-white/10 shadow-lg shadow-acid/5'
                    : 'bg-transparent border border-transparent'
                }`}
            style={{ width: 'min(90vw, 720px)' }}
        >
            {/* Brand */}
            <a href="#hero" className="flex items-center gap-2 px-3 py-1.5 shrink-0">
                <Zap className="w-5 h-5 text-acid" strokeWidth={2.5} />
                <span className="font-display font-bold text-sm text-ghost tracking-tight">
                    ChainPulse
                </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1 ml-auto">
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className="px-3 py-1.5 text-xs font-display font-medium text-muted hover:text-ghost transition-colors duration-200"
                    >
                        {link.label}
                    </a>
                ))}
                <a
                    href="#cta"
                    className="magnetic-btn magnetic-btn-primary ml-2 !py-2 !px-4 !text-xs"
                >
                    Go Live
                </a>
            </div>

            {/* Mobile Toggle */}
            <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden ml-auto px-3 py-1.5 text-ghost"
                aria-label="Toggle navigation"
            >
                <div className="w-5 flex flex-col gap-1">
                    <span className={`block h-0.5 bg-ghost rounded transition-transform duration-300 ${mobileOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
                    <span className={`block h-0.5 bg-ghost rounded transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                    <span className={`block h-0.5 bg-ghost rounded transition-transform duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
                </div>
            </button>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="absolute top-full left-0 w-full mt-2 bg-void/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:hidden">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2.5 text-sm font-display text-muted hover:text-ghost transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#cta"
                        onClick={() => setMobileOpen(false)}
                        className="magnetic-btn magnetic-btn-primary w-full mt-3 !text-sm"
                    >
                        Go Live
                    </a>
                </div>
            )}
        </nav>
    );
}
