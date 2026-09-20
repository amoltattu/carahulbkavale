'use client';

import React from 'react';
import { 
  Factory, Code2, Warehouse, HeartPulse, ShoppingBag, 
  Landmark, UtensilsCrossed, Truck
} from 'lucide-react';

const stats = [
  { value: '8+', label: 'Years of Practice' },
  { value: '15+', label: 'Qualified Team Members' },
  { value: '3', label: 'Core Practice Areas' },
  { value: 'Pune', label: 'Prabhat Road & Karvenagar' },
];

const SECTORS_MARQUEE = [
  { name: 'E-Commerce & Multi-outlet Retail', icon: ShoppingBag },
  { name: 'NGOs, Charitable & Educational Trusts', icon: Landmark },
  { name: 'IT, SaaS & Software Exporters', icon: Code2 },
  { name: 'Real Estate & RERA Construction', icon: Warehouse },
  { name: 'Hospitality & Food Services', icon: UtensilsCrossed },
  { name: 'Manufacturing & Engineering', icon: Factory },
  { name: 'Logistics & Supply Chain', icon: Truck },
];

export default function AboutFirm() {
  return (
    <section id="about" className="af-root">

      {/* ════════════════════════════════════════════════════
          TOP — Eyebrow + split headline + body
      ════════════════════════════════════════════════════ */}
      <div className="af-top">

        {/* Left: eyebrow + headline */}
        <div className="af-top__left">
          <p className="af-eyebrow">Trusted Financial &amp; Advisory Partner</p>
          <h2 className="af-heading">
            Dedicated to Your<br />
            <em>Sustainable Growth</em>
          </h2>
        </div>

        {/* Right: body + CTA */}
        <div className="af-top__right">
          <p className="af-body">
            At Rahul B. Kavale &amp; Co., we believe that the future of professional
            services lies in client-centric collaboration, technical precision, and collective growth.
            We are committed to helping modern businesses simplify their direct and indirect taxation,
            comply with regulatory filings, and navigate financial complexities with confidence.
          </p>
          <a href="/about-us" className="af-cta">
            Learn about the firm
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>

      </div>

      {/* ════════════════════════════════════════════════════
          BOTTOM — Full-bleed team image + stat overlay
      ════════════════════════════════════════════════════ */}
      <div className="af-bottom">

        {/* Team image — full bleed */}
        <div className="af-img-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/team%20image.jpg"
            alt="Rahul B. Kavale & Co. — our team"
            loading="lazy"
            decoding="async"
            className="af-img"
          />
          {/* Gradient fade at the bottom for stat bar readability */}
          <div className="af-img-fade" />
        </div>

        {/* Banner — overlaid on bottom of image (Transparent Single Line) */}
        <div className="af-stats">
          <h2 className="text-white font-serif text-sm sm:text-lg md:text-xl lg:text-2xl font-semibold tracking-tight text-center whitespace-nowrap drop-shadow-md">
            Chartered Accountancy &amp; Advisory Practice | Prabhat Road &amp; Karvenagar, Pune
          </h2>
        </div>

      </div>

      {/* Moving Marquee Strip (White Background) */}
      <div className="relative w-full overflow-hidden py-3.5 bg-white border-t border-slate-200">
        {/* Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex gap-4 w-max animate-af-marquee hover:[animation-play-state:paused]">
          {[...SECTORS_MARQUEE, ...SECTORS_MARQUEE].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-4 py-2 bg-white border border-slate-200/90 rounded-full shadow-xs hover:border-[#2251ff] hover:shadow-md transition-all shrink-0 cursor-default"
              >
                <div className="w-7 h-7 rounded-full bg-blue-50 text-[#2251ff] flex items-center justify-center shrink-0">
                  <Icon size={14} />
                </div>
                <span className="block text-xs font-bold text-slate-800 leading-tight">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Styles ── */}
      <style>{`
        .af-root {
          background: #fff;
          color: #111827;
          border-top: 1px solid #f1f5f9;
          overflow: hidden;
        }

        /* ── Top split row ── */
        .af-top {
          max-width: 1280px;
          margin: 0 auto;
          padding: 72px 4rem 52px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          align-items: flex-end;
        }

        /* Left */
        .af-eyebrow {
          font-size: clamp(15px, 1.2vw, 17px);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.22em;
          color: rgb(34, 81, 255);
          margin: 0 0 22px;
        }
        .af-heading {
          font-family: var(--font-serif);
          font-size: clamp(42px, 4.8vw, 68px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.02em;
          color: #0f172a;
          margin: 0;
        }
        .af-heading em {
          font-style: italic;
          color: rgb(34, 81, 255);
        }

        /* Right */
        .af-top__right {
          display: flex;
          flex-direction: column;
          gap: 28px;
          padding-bottom: 6px;
        }
        .af-body {
          font-size: clamp(15px, 1.15vw, 17px);
          line-height: 1.85;
          color: #475569;
          margin: 0;
        }
        .af-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 700;
          color: rgb(34, 81, 255);
          text-decoration: underline;
          text-underline-offset: 4px;
          letter-spacing: 0.01em;
          transition: gap 0.25s ease;
        }
        .af-cta:hover { gap: 14px; }

        /* ── Bottom image area ── */
        .af-bottom {
          position: relative;
          width: 100%;
          height: clamp(240px, 32vw, 480px);
        }
        .af-img-wrap {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .af-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 25%;
          transform: scale(1);
          transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform;
          display: block;
        }
        .af-img-wrap:hover .af-img { transform: scale(1.05); }

        /* Bottom gradient for stat bar legibility */
        .af-img-fade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom,
            transparent 40%,
            rgba(7, 14, 26, 0.72) 100%
          );
        }

        /* ── Metric Banner (Transparent Single Line Overlay) ── */
        .af-stats {
          position: absolute;
          bottom: 16px;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 8px 24px;
          background: transparent;
          z-index: 10;
        }
        .af-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 20px 28px 24px;
          border-right: 1px solid rgba(255,255,255,0.1);
        }
        .af-stat:last-child { border-right: none; }
        .af-stat__value {
          font-family: var(--font-serif);
          font-size: clamp(28px, 3vw, 42px);
          font-weight: 700;
          color: #fff;
          line-height: 1;
          letter-spacing: -0.02em;
        }
        .af-stat__label {
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.55);
        }

        @keyframes af-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-af-marquee {
          animation: af-marquee 32s linear infinite;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .af-top {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 48px 1.25rem 36px;
          }
          .af-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .af-stat {
            padding: 14px 18px 18px;
          }
          .af-bottom {
            height: clamp(260px, 60vw, 400px);
          }
        }
      `}</style>
    </section>
  );
}
