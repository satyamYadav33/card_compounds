import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProofBar from './components/SocialProofBar';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    const cursorDotRef = useRef(null);
    const cursorRingRef = useRef(null);
    const overlayRef = useRef(null);
    const [loaded, setLoaded] = useState(false);

    // ===== LENIS SMOOTH SCROLL =====
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
        };
    }, []);

    // ===== CUSTOM CURSOR =====
    useEffect(() => {
        const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
        if (isTouchDevice) return;

        const dot = cursorDotRef.current;
        const ring = cursorRingRef.current;
        if (!dot || !ring) return;

        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;
        };

        const onMouseDown = () => dot.classList.add('clicking');
        const onMouseUp = () => dot.classList.remove('clicking');

        // Ring lerp
        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;
            requestAnimationFrame(animateRing);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        animateRing();

        // Hover states
        const addHoverListeners = () => {
            document.querySelectorAll('button, a, .magnetic-btn').forEach((el) => {
                el.addEventListener('mouseenter', () => ring.classList.add('hovering-button'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hovering-button'));
            });
            document.querySelectorAll('p, span, h1, h2, h3, h4, li').forEach((el) => {
                el.addEventListener('mouseenter', () => ring.classList.add('hovering-text'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hovering-text'));
            });
        };

        // Delay to ensure all DOM elements are mounted
        const timeout = setTimeout(addHoverListeners, 2500);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            clearTimeout(timeout);
        };
    }, []);

    // ===== PAGE LOAD SEQUENCE =====
    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => setLoaded(true),
        });

        // 1. Stagger brand letters in
        tl.fromTo(
            '.brand-letter',
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.08,
                stagger: 0.06,
                ease: 'power3.out',
            }
        );

        // 2. Hold
        tl.to({}, { duration: 0.4 });

        // 3. Wipe overlay up
        tl.to(overlayRef.current, {
            y: '-100%',
            duration: 0.8,
            ease: 'power3.inOut',
        });
    }, []);

    const brandName = 'CHAINPULSE';

    return (
        <>
            {/* Page Load Overlay */}
            <div ref={overlayRef} className="page-load-overlay">
                {brandName.split('').map((letter, i) => (
                    <span key={i} className="brand-letter" style={{ opacity: 0 }}>
                        {letter}
                    </span>
                ))}
            </div>

            {/* Custom Cursor */}
            <div ref={cursorDotRef} className="cursor-dot" />
            <div ref={cursorRingRef} className="cursor-ring" />

            {/* Main Content */}
            <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}>
                <Navbar />
                <Hero />
                <SocialProofBar />
                <Features />
                <HowItWorks />
                <Stats />
                <Testimonials />
                <FAQ />
                <FinalCTA />
                <Footer />
            </div>
        </>
    );
}
