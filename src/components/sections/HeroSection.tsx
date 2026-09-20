'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { MorphingText } from '@/components/ui/MorphingText';
import { ShineBorder } from '@/components/ui/ShineBorder';

export default function HeroSection() {
  const slides = [
    {
      desc: 'Founder-led counsel and dedicated compliance. We navigate the complex regulations to keep your business safe, so you can focus on scaling. Trusted for 8 years.',
    },
    {
      desc: 'From direct and indirect tax planning to rigorous audits and risk mitigation, our work is built to protect what our clients have built.',
    },
    {
      desc: 'Financial engineering, CFO advisory, and automated compliance — precision-built for manufacturers, technology firms, and conglomerates across India.',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => { });
    }
  }, []);

  return (
    <section className="hero-root">

      {/* ── Shine border around the entire hero section ── */}
      <ShineBorder duration={14} borderWidth={3.5} shineColor={["var(--primary)", "#ffffff", "var(--primary-light)", "var(--primary)"]} />

      {/* ── Earth Globe Background Video ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        data-nosnippet
        className="hero-video"
        src="/video/home-banner.mp4"
      />

      {/* ── Clear, subtle gradient overlay for pristine background visibility ── */}
      <div className="hero-overlay" />

      {/* ── Content ── */}
      <div className="hero-content py-12 sm:py-16">
        {/* Text block — center-aligned */}
        <div className="hero-content-inner space-y-5 animate-fade-in text-center max-w-4xl pt-6 sm:pt-10 mx-auto">
          
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight tracking-tight text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
            Tax, Audit &amp; Advisory
          </h1>

          {/* Center-aligned subtitle */}
          <p className="hero-subtitle text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed font-normal font-sans text-center max-w-2xl mx-auto space-y-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            <span className="block">Founder-led counsel and dedicated compliance.</span>
            <span className="block">We navigate the complex regulations to keep your business safe, so you can focus on scaling.</span>
          </p>
        </div>

        {/* Action Buttons — CENTERED */}
        <div className="hero-buttons flex flex-col sm:flex-row gap-3.5 pt-6 pb-6 font-sans justify-center items-center w-full max-w-sm sm:max-w-none mx-auto">
          <a 
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF6EE] text-[#0B1E36] font-semibold px-8 py-3.5 rounded-full text-sm sm:text-base transition-all shadow-lg hover:shadow-white/10 hover:-translate-y-0.5 text-center cursor-pointer"
          >
            Book a Consultation
          </a>
          <a 
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/80 hover:bg-white hover:text-[#0B1E36] text-white font-semibold px-8 py-3.5 rounded-full text-sm sm:text-base transition-all hover:-translate-y-0.5 text-center cursor-pointer"
          >
            Explore Services
          </a>
        </div>

      </div>

      {/* ── All styles ── */}
      <style>{`
        /* Root */
        .hero-root {
          position: relative;
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #0B1E36;
          overflow: hidden;
        }

        /* Video - enhanced brightness, contrast, and crystal clarity */
        .hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center bottom;
          z-index: 0;
          transform: scale(1.02);
          filter: contrast(1.1) brightness(1.2);
        }

        /* Subtle atmospheric overlay — keeping the background globe bright, clear & vivid */
        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: radial-gradient(
            circle at 50% 55%,
            rgba(5, 13, 30, 0.15) 0%,
            rgba(11, 31, 58, 0.35) 55%,
            rgba(5, 13, 30, 0.60) 100%
          );
        }

        /* Content layer */
        .hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 90rem;
          margin: 0 auto !important;
          padding: 4.5rem 1.5rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .hero-content-inner {
          text-align: center !important;
          margin: 0 auto !important;
          width: 100%;
          max-width: 56rem;
        }
        .hero-content h1 {
          text-align: center !important;
          margin: 0 auto !important;
        }
        .hero-subtitle {
          text-align: center !important;
          margin: 0 auto !important;
          max-width: 42rem;
        }
        .hero-buttons {
          display: flex;
          justify-content: center !important;
          align-items: center;
          width: 100%;
          margin: 0 auto;
        }

        /* SCROLL indicator — Centered */
        .hero-scroll-wrap {
          display: flex;
          justify-content: center !important;
          width: 100%;
          padding-bottom: 0.5rem;
        }
        .hero-scroll {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          color: rgba(255,255,255,0.65);
          transition: color 0.2s ease;
        }
        .hero-scroll:hover { color: rgba(255,255,255,0.95); }
        .hero-scroll__label {
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.32em;
          line-height: 1;
        }
        .hero-scroll__circle {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.28);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: scrollBounce 1.6s ease-in-out infinite;
          transition: border-color 0.2s ease;
        }
        .hero-scroll:hover .hero-scroll__circle {
          border-color: rgba(255,255,255,0.7);
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(4px); }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hero-content { padding: 6.5rem 1.25rem 2rem 1.25rem; }
        }
      `}</style>
    </section>
  );
}
