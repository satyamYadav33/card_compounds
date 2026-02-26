export default function SocialProofBar() {
    const chains = [
        'Ethereum', 'Solana', 'Base', 'Arbitrum', 'Polygon',
        'Optimism', 'Avalanche', 'BNB Chain', 'zkSync', 'Fantom',
    ];

    const stats = [
        '47,000+ wallets tracked',
        '12 chains supported',
        '< 200ms alert latency',
        '99.97% uptime',
        '$2.1B+ portfolio value monitored',
        '4.9★ on Product Hunt',
    ];

    return (
        <section className="relative py-8 md:py-12 border-y border-white/5 bg-panel/50 overflow-hidden">
            {/* Row 1 — Chain logos as text badges */}
            <div className="ticker-mask mb-4">
                <div className="flex animate-scroll" style={{ width: 'max-content' }}>
                    {[...chains, ...chains].map((chain, i) => (
                        <div key={i} className="flex items-center gap-2 px-6 shrink-0">
                            <span className="w-2 h-2 rounded-full bg-neon/60" />
                            <span className="font-mono text-xs text-muted whitespace-nowrap tracking-wide">
                                {chain}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Row 2 — Stats */}
            <div className="ticker-mask">
                <div
                    className="flex animate-scroll"
                    style={{ width: 'max-content', animationDirection: 'reverse' }}
                >
                    {[...stats, ...stats].map((stat, i) => (
                        <div key={i} className="flex items-center gap-3 px-6 shrink-0">
                            <span className="text-acid text-[10px]">◆</span>
                            <span className="font-display text-xs text-ghost/70 whitespace-nowrap font-medium">
                                {stat}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
