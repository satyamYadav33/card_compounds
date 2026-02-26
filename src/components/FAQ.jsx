import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FAQ() {
    const faqs = [
        {
            question: 'Is my wallet data safe with ChainPulse?',
            answer:
                'ChainPulse is read-only. We never request transaction signing permissions. Your wallet connects via public address only — we index on-chain data the same way any block explorer does. No private keys. No seed phrases. No custody.',
        },
        {
            question: 'Which chains do you support?',
            answer:
                'Ethereum, Solana, Base, Arbitrum, Polygon, Optimism, Avalanche, BNB Chain, zkSync, and Fantom. We add new chains based on trader demand — most ship within 2 weeks of request.',
        },
        {
            question: 'How fast are the alerts?',
            answer:
                'Sub-200ms from on-chain event to your notification. We run dedicated RPC nodes on every supported chain — no third-party indexer delays. Whale movements, price thresholds, and liquidation warnings hit your feed before they hit Twitter.',
        },
        {
            question: 'Can I track multiple wallets at once?',
            answer:
                'Unlimited wallets. You can link hardware wallets, hot wallets, multi-sigs, and exchange deposit addresses. Every position across every wallet rolls up into one unified PnL view with per-wallet and per-chain breakdowns.',
        },
        {
            question: 'What does the pricing look like?',
            answer:
                'Free tier covers 3 wallets across 2 chains with basic PnL tracking. Pro unlocks unlimited wallets, all chains, smart alerts, gas analytics, and whale tracking at $29/month. Volume discounts for trading desks.',
        },
        {
            question: 'Do you have an API or mobile app?',
            answer:
                'REST and WebSocket APIs are available on Pro. Mobile apps for iOS and Android are in closed beta — join the waitlist from your dashboard. Push notifications for alerts work on both platforms today.',
        },
    ];

    const [openIndex, setOpenIndex] = useState(null);
    const sectionRef = useRef(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.faq-item',
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="faq" ref={sectionRef} className="section-padding max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <span className="font-mono text-xs text-acid tracking-widest uppercase mb-3 block">
                    Intel
                </span>
                <h2
                    className="font-display font-bold text-ghost leading-tight"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                >
                    Questions traders{' '}
                    <span className="font-drama italic gradient-text">actually ask</span>
                </h2>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, i) => (
                    <div
                        key={i}
                        className="faq-item bg-panel rounded-2xl border border-white/5 overflow-hidden"
                    >
                        <button
                            onClick={() => toggle(i)}
                            className="w-full flex items-center justify-between p-5 md:p-6 text-left group"
                            aria-expanded={openIndex === i}
                        >
                            <span className="font-display font-semibold text-ghost text-sm md:text-base pr-4">
                                {faq.question}
                            </span>
                            <span
                                className={`shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-acid/30 ${openIndex === i ? 'rotate-45 bg-acid/10 border-acid/30' : ''
                                    }`}
                            >
                                <Plus className="w-4 h-4 text-muted" />
                            </span>
                        </button>
                        <div
                            className="transition-all duration-300 ease-in-out"
                            style={{
                                maxHeight: openIndex === i ? '300px' : '0',
                                opacity: openIndex === i ? 1 : 0,
                                overflow: 'hidden',
                            }}
                        >
                            <p className="px-5 md:px-6 pb-5 md:pb-6 font-display text-muted text-sm leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
