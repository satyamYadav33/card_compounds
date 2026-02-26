import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import * as THREE from 'three';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
    const canvasRef = useRef(null);
    const contentRef = useRef(null);
    const sectionRef = useRef(null);

    // Three.js Particle Field
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 50;

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        const isMobile = window.matchMedia('(pointer: coarse)').matches;
        renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Particles
        const particleCount = isMobile ? 600 : 1500;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 120;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
            velocities[i * 3] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
            sizes[i] = Math.random() * 2 + 0.5;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 1.5,
            color: new THREE.Color('#C8F400'),
            transparent: true,
            opacity: 0.7,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Secondary particle system — dimmer green
        const geometry2 = new THREE.BufferGeometry();
        const positions2 = new Float32Array(300 * 3);
        for (let i = 0; i < 300; i++) {
            positions2[i * 3] = (Math.random() - 0.5) * 140;
            positions2[i * 3 + 1] = (Math.random() - 0.5) * 100;
            positions2[i * 3 + 2] = (Math.random() - 0.5) * 80;
        }
        geometry2.setAttribute('position', new THREE.BufferAttribute(positions2, 3));
        const material2 = new THREE.PointsMaterial({
            size: 0.8,
            color: new THREE.Color('#00FF87'),
            transparent: true,
            opacity: 0.35,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true,
        });
        const particles2 = new THREE.Points(geometry2, material2);
        scene.add(particles2);

        // Mouse interaction
        const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
        const onMouseMove = (e) => {
            mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('mousemove', onMouseMove);

        // Reduced motion check
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Animation loop
        const animate = () => {
            if (prefersReduced) {
                renderer.render(scene, camera);
                return;
            }

            mouse.x += (mouse.targetX - mouse.x) * 0.05;
            mouse.y += (mouse.targetY - mouse.y) * 0.05;

            particles.rotation.y += 0.0003;
            particles.rotation.x += 0.0001;
            particles2.rotation.y -= 0.0002;

            // Subtle camera tilt following mouse (max 8 degrees)
            camera.rotation.y = mouse.x * 0.14;
            camera.rotation.x = mouse.y * 0.08;

            // Animate positions
            const pos = geometry.attributes.position.array;
            for (let i = 0; i < particleCount; i++) {
                pos[i * 3] += velocities[i * 3];
                pos[i * 3 + 1] += velocities[i * 3 + 1];

                if (Math.abs(pos[i * 3]) > 60) velocities[i * 3] *= -1;
                if (Math.abs(pos[i * 3 + 1]) > 40) velocities[i * 3 + 1] *= -1;
            }
            geometry.attributes.position.needsUpdate = true;

            renderer.render(scene, camera);
        };

        renderer.setAnimationLoop(animate);

        // Resize handler
        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', onResize);

        // Fade in canvas
        gsap.fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 1.5, delay: 0.3, ease: 'power2.out' });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onResize);
            renderer.setAnimationLoop(null);
            renderer.dispose();
            geometry.dispose();
            material.dispose();
            geometry2.dispose();
            material2.dispose();
        };
    }, []);

    // GSAP content animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            const elements = contentRef.current?.querySelectorAll('.hero-anim');
            if (!elements) return;
            gsap.fromTo(
                elements,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.12,
                    ease: 'power3.out',
                    delay: 1.6,
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="hero"
            ref={sectionRef}
            className="relative w-full overflow-hidden"
            style={{ height: '100dvh' }}
        >
            {/* Three.js Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ opacity: 0 }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/80 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-void/60 to-transparent pointer-events-none" />

            {/* Content */}
            <div
                ref={contentRef}
                className="relative z-10 h-full flex flex-col justify-end items-start px-6 pb-16 md:px-16 md:pb-20 max-w-7xl mx-auto"
            >
                {/* Line 1 — Brand phrase */}
                <div className="hero-anim flex items-center gap-3 mb-4">
                    <span className="inline-block w-2 h-2 rounded-full bg-acid animate-pulse-dot" />
                    <span className="font-mono text-xs text-acid tracking-widest uppercase">
                        Cross-Chain Command Center
                    </span>
                </div>

                {/* Line 2 — Drama headline */}
                <h1 className="hero-anim mb-6">
                    <span className="block font-display font-bold text-ghost leading-[1.05]"
                        style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}>
                        Every wallet.
                    </span>
                    <span className="block font-drama italic leading-[1.05]"
                        style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)' }}>
                        <span className="gradient-text">Every chain.</span>
                    </span>
                    <span className="block font-display font-bold text-ghost leading-[1.05]"
                        style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}>
                        One pulse.
                    </span>
                </h1>

                {/* Line 3 — Description */}
                <p className="hero-anim text-muted font-display text-sm md:text-base max-w-md mb-8 leading-relaxed">
                    Real-time PnL, gas analytics, and on-chain signals across Ethereum, Solana, Base, and Arbitrum. Stop switching tabs. Start trading with clarity.
                </p>

                {/* CTA */}
                <div className="hero-anim flex flex-wrap gap-4">
                    <a href="#cta" className="magnetic-btn magnetic-btn-primary">
                        Connect Wallet
                        <ArrowRight className="w-4 h-4" />
                    </a>
                    <a href="#features" className="magnetic-btn magnetic-btn-secondary">
                        See How It Works
                    </a>
                </div>

                {/* Subtle scroll indicator */}
                <div className="hero-anim absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
                    <span className="font-mono text-[10px] text-muted tracking-widest uppercase">Scroll</span>
                    <div className="w-px h-8 bg-gradient-to-b from-acid/50 to-transparent" />
                </div>
            </div>
        </section>
    );
}
