import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Terminal, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ========== Card 1: Diagnostic Shuffler ========== */
function DiagnosticShuffler() {
    const items = [
        { chain: 'Ethereum', status: 'Synced', latency: '45ms', color: '#00FF87' },
        { chain: 'Solana', status: 'Synced', latency: '12ms', color: '#00FF87' },
        { chain: 'Arbitrum', status: 'Synced', latency: '38ms', color: '#00FF87' },
        { chain: 'Base', status: 'Indexing', latency: '120ms', color: '#C8F400' },
        { chain: 'Polygon', status: 'Synced', latency: '51ms', color: '#00FF87' },
    ];

    const [visibleItems, setVisibleItems] = useState(items.slice(0, 3));
    const [shuffleIndex, setShuffleIndex] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setShuffleIndex((prev) => {
                const next = (prev + 1) % items.length;
                setVisibleItems([
                    items[next % items.length],
                    items[(next + 1) % items.length],
                    items[(next + 2) % items.length],
                ]);
                return next;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-panel rounded-[2rem] border border-acid/10 p-6 shadow-xl h-full flex flex-col">
            <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-acid" />
                <h3 className="font-display font-bold text-ghost text-[1.1rem]">Multi-Chain Status</h3>
            </div>
            <p className="font-display text-muted text-[0.85rem] mb-5">
                Every chain. One heartbeat. Always in sync.
            </p>
            <div
                ref={containerRef}
                className="flex-1 flex flex-col gap-2"
                style={{ perspective: '800px' }}
            >
                {visibleItems.map((item, i) => (
                    <div
                        key={`${item.chain}-${shuffleIndex}-${i}`}
                        className="flex items-center justify-between bg-void/60 rounded-xl px-4 py-3 border border-white/5"
                        style={{
                            animation: 'flipIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
                            animationDelay: `${i * 80}ms`,
                            opacity: 0,
                        }}
                    >
                        <div className="flex items-center gap-3">
                            <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="font-mono text-xs text-ghost">{item.chain}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="font-mono text-[10px] text-muted">{item.latency}</span>
                            <span
                                className="font-mono text-[10px] font-medium"
                                style={{ color: item.color }}
                            >
                                {item.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            <style>{`
        @keyframes flipIn {
          from { opacity: 0; transform: rotateX(20deg) translateY(-8px); }
          to { opacity: 1; transform: rotateX(0) translateY(0); }
        }
      `}</style>
        </div>
    );
}

/* ========== Card 2: Telemetry Typewriter ========== */
function TelemetryTypewriter() {
    const messages = [
        '▸ Whale alert: 2,400 ETH moved to Binance',
        '▸ SOL/USDC entry signal triggered at $148.20',
        '▸ Gas spike detected on Ethereum — 85 gwei',
        '▸ Portfolio PnL: +$12,847 (24h)',
        '▸ Liquidation risk: AAVE position at 1.12x',
        '▸ ARB whale accumulation — 3.2M tokens in 4h',
    ];

    const [displayText, setDisplayText] = useState('');
    const [messageIndex, setMessageIndex] = useState(0);
    const [isScrambling, setIsScrambling] = useState(false);

    useEffect(() => {
        let charIndex = 0;
        let scrambleTimeout;
        const currentMessage = messages[messageIndex];

        const typeChar = () => {
            if (charIndex <= currentMessage.length) {
                setDisplayText(currentMessage.slice(0, charIndex));
                charIndex++;
                scrambleTimeout = setTimeout(typeChar, 15);
            } else {
                // Hold, then scramble
                scrambleTimeout = setTimeout(() => {
                    setIsScrambling(true);
                    let scrambleCount = 0;
                    const scramble = () => {
                        if (scrambleCount < 12) {
                            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
                            let result = '';
                            for (let i = 0; i < 30; i++) {
                                result += chars.charAt(Math.floor(Math.random() * chars.length));
                            }
                            setDisplayText('▸ ' + result);
                            scrambleCount++;
                            scrambleTimeout = setTimeout(scramble, 33);
                        } else {
                            setIsScrambling(false);
                            setMessageIndex((prev) => (prev + 1) % messages.length);
                        }
                    };
                    scramble();
                }, 2000);
            }
        };

        typeChar();
        return () => clearTimeout(scrambleTimeout);
    }, [messageIndex]);

    return (
        <div className="bg-panel rounded-[2rem] border border-acid/10 p-6 shadow-xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-acid" />
                    <h3 className="font-display font-bold text-ghost text-[1.1rem]">Live Signal Feed</h3>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse-dot" />
                    <span className="font-mono text-[10px] text-neon">LIVE</span>
                </div>
            </div>
            <p className="font-display text-muted text-[0.85rem] mb-5">
                On-chain signals, decoded and delivered in real time.
            </p>

            <div className="flex-1 bg-void/60 rounded-xl border border-white/5 p-4 flex flex-col justify-between min-h-[120px]">
                <div>
                    <span
                        className={`font-mono text-xs leading-relaxed ${isScrambling ? 'text-acid/40' : 'text-ghost'
                            }`}
                    >
                        {displayText}
                    </span>
                    <span className="inline-block w-[2px] h-3.5 bg-acid ml-0.5 animate-[blink_1s_step-end_infinite]" />
                </div>
                <div className="flex gap-2 mt-4">
                    {['Whale', 'PnL', 'Gas', 'Liquidation'].map((tag) => (
                        <span
                            key={tag}
                            className="font-mono text-[9px] px-2 py-0.5 rounded-full border border-acid/15 text-muted"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
        </div>
    );
}

/* ========== Card 3: Signal Graph ========== */
function SignalGraph() {
    const svgRef = useRef(null);
    const [hoveredPoint, setHoveredPoint] = useState(null);

    const dataPoints = [
        { x: 20, y: 140, label: 'Jan', value: '+2.4%' },
        { x: 70, y: 110, label: 'Feb', value: '+8.1%' },
        { x: 120, y: 125, label: 'Mar', value: '+5.2%' },
        { x: 170, y: 70, label: 'Apr', value: '+18.7%' },
        { x: 220, y: 85, label: 'May', value: '+14.3%' },
        { x: 270, y: 40, label: 'Jun', value: '+26.9%' },
        { x: 320, y: 55, label: 'Jul', value: '+22.1%' },
    ];

    const pathD = dataPoints
        .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
        .join(' ');

    useEffect(() => {
        const path = svgRef.current?.querySelector('.graph-line');
        if (!path) return;
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        gsap.to(path, {
            strokeDashoffset: 0,
            duration: 2,
            ease: 'power2.out',
            delay: 0.5,
            scrollTrigger: {
                trigger: path,
                start: 'top 80%',
            },
        });
    }, []);

    return (
        <div className="bg-panel rounded-[2rem] border border-acid/10 p-6 shadow-xl h-full flex flex-col">
            <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-neon" />
                <h3 className="font-display font-bold text-ghost text-[1.1rem]">Portfolio Performance</h3>
            </div>
            <p className="font-display text-muted text-[0.85rem] mb-5">
                Alerts that fire before the crowd reacts. Not after.
            </p>

            <div className="flex-1 relative bg-void/60 rounded-xl border border-white/5 p-3 min-h-[180px]">
                <svg
                    ref={svgRef}
                    viewBox="0 0 340 170"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                >
                    {/* Grid lines */}
                    {[40, 80, 120].map((y) => (
                        <line key={y} x1="10" y1={y} x2="330" y2={y} stroke="#1a1f18" strokeWidth="0.5" />
                    ))}

                    {/* Gradient fill under line */}
                    <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#C8F400" />
                            <stop offset="100%" stopColor="#00FF87" />
                        </linearGradient>
                        <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#C8F400" stopOpacity="0.15" />
                            <stop offset="100%" stopColor="#C8F400" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* Fill area */}
                    <path
                        d={`${pathD} L 320 170 L 20 170 Z`}
                        fill="url(#fillGrad)"
                        className="graph-line"
                        style={{ opacity: 0.5 }}
                    />

                    {/* Line */}
                    <path
                        className="graph-line"
                        d={pathD}
                        fill="none"
                        stroke="url(#lineGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Data points */}
                    {dataPoints.map((p, i) => (
                        <g key={i}>
                            <circle
                                cx={p.x}
                                cy={p.y}
                                r="4"
                                fill="#080A06"
                                stroke="#C8F400"
                                strokeWidth="2"
                                className="cursor-pointer"
                                style={{
                                    animation: `pointPulse 2s ease-in-out ${i * 0.3}s infinite`,
                                }}
                                onMouseEnter={() => setHoveredPoint(i)}
                                onMouseLeave={() => setHoveredPoint(null)}
                            />
                            {hoveredPoint === i && (
                                <g>
                                    <rect
                                        x={p.x - 25}
                                        y={p.y - 28}
                                        width="50"
                                        height="20"
                                        rx="4"
                                        fill="#0D110C"
                                        stroke="#C8F400"
                                        strokeWidth="0.5"
                                    />
                                    <text
                                        x={p.x}
                                        y={p.y - 15}
                                        textAnchor="middle"
                                        fill="#C8F400"
                                        fontSize="9"
                                        fontFamily="'Fira Code', monospace"
                                    >
                                        {p.value}
                                    </text>
                                </g>
                            )}
                        </g>
                    ))}
                </svg>

                {/* Y-axis label */}
                <span className="absolute top-2 left-3 font-mono text-[9px] text-muted">PnL %</span>
            </div>

            <style>{`
        @keyframes pointPulse {
          0%, 100% { r: 4; }
          50% { r: 5.5; }
        }
      `}</style>
        </div>
    );
}

/* ========== Features Section ========== */
export default function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.feature-card',
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.15,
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
        <section id="features" ref={sectionRef} className="section-padding max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
                <span className="font-mono text-xs text-acid tracking-widest uppercase mb-3 block">
                    Core Systems
                </span>
                <h2 className="font-display font-bold text-ghost leading-tight"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}>
                    Built for traders who{' '}
                    <span className="font-drama italic gradient-text">refuse to fly blind</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="feature-card"><DiagnosticShuffler /></div>
                <div className="feature-card"><TelemetryTypewriter /></div>
                <div className="feature-card"><SignalGraph /></div>
            </div>
        </section>
    );
}
