import { Zap, Github, Twitter } from 'lucide-react';

export default function Footer() {
    const year = new Date().getFullYear();

    const productLinks = [
        { label: 'Features', href: '#features' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Pricing', href: '#stats' },
        { label: 'API Docs', href: '#' },
    ];

    const companyLinks = [
        { label: 'About', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact', href: '#' },
    ];

    return (
        <footer className="bg-panel rounded-t-[3.5rem] mt-8">
            <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Zap className="w-5 h-5 text-acid" strokeWidth={2.5} />
                            <span className="font-display font-bold text-ghost text-lg tracking-tight">
                                ChainPulse
                            </span>
                        </div>
                        <p className="font-display text-muted text-sm leading-relaxed max-w-xs mb-6">
                            Cross-chain portfolio command center. Every wallet. Every signal. One pulse.
                        </p>

                        {/* System Status */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-void/60 border border-white/5">
                            <span className="w-2 h-2 rounded-full bg-neon animate-pulse-dot" />
                            <span className="font-mono text-[10px] text-neon tracking-wide">
                                ALL SYSTEMS OPERATIONAL
                            </span>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="font-display font-semibold text-ghost text-xs uppercase tracking-widest mb-4">
                            Product
                        </h4>
                        <ul className="space-y-2.5">
                            {productLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="font-display text-muted text-sm hover:text-ghost transition-colors duration-200"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-display font-semibold text-ghost text-xs uppercase tracking-widest mb-4">
                            Company
                        </h4>
                        <ul className="space-y-2.5">
                            {companyLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="font-display text-muted text-sm hover:text-ghost transition-colors duration-200"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal & Social */}
                    <div>
                        <h4 className="font-display font-semibold text-ghost text-xs uppercase tracking-widest mb-4">
                            Legal
                        </h4>
                        <ul className="space-y-2.5 mb-6">
                            <li>
                                <a href="#" className="font-display text-muted text-sm hover:text-ghost transition-colors duration-200">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="font-display text-muted text-sm hover:text-ghost transition-colors duration-200">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="font-display text-muted text-sm hover:text-ghost transition-colors duration-200">
                                    Security
                                </a>
                            </li>
                        </ul>

                        {/* Social */}
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-ghost hover:border-acid/30 transition-all duration-200"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-ghost hover:border-acid/30 transition-all duration-200"
                                aria-label="GitHub"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <span className="font-mono text-xs text-muted/60">
                        © {year} ChainPulse. All rights reserved.
                    </span>
                    <span className="font-mono text-[10px] text-muted/40">
                        Built for traders, by traders.
                    </span>
                </div>
            </div>
        </footer>
    );
}
