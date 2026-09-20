'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowUpRight, Cpu, ShieldCheck, Scale, TrendingUp } from 'lucide-react';

const CARDS = [
  {
    num: '01',
    title: 'Direct Taxation & Litigation',
    desc: 'Appellate representation before Assessing Officers, CIT(Appeals), and ITAT tribunals, with comprehensive tax return compliance.',
    icon: Scale,
  },
  {
    num: '02',
    title: 'GST & Indirect Tax Compliance',
    desc: 'Departmental audit representations, GSTR reconciliations, input tax credit reviews, and statutory periodic filings.',
    icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'Corporate Law & Secretarial',
    desc: 'Company incorporations, ROC annual filings, secretarial documentation, share valuations, and MCA statutory compliance.',
    icon: TrendingUp,
  },
  {
    num: '04',
    title: 'Statutory & Internal Audits',
    desc: 'Independent statutory audits, internal financial controls (IFC) assessments, and tax audits under the Income Tax Act.',
    icon: Cpu,
  },
];

const METHODOLOGY = [
  { step: '01', title: 'Statutory Diagnostics & Scrutiny', desc: 'Objective review of existing filings, financial statements, and regulatory compliance health.' },
  { step: '02', title: 'Compliance Architecture', desc: 'Establishing entity-specific compliance calendars, tax schedules, and secretarial timelines.' },
  { step: '03', title: 'Execution & Regulatory Filing', desc: 'Preparation, verification, and timely submission of returns, audit reports, and statutory forms.' },
  { step: '04', title: 'Periodic Review & Governance', desc: 'Quarterly compliance reviews, internal controls monitoring, and regulatory updates.' },
];

const TOTAL = CARDS.length;
const TRIPLED_TOTAL = TOTAL * 3;
const DEFAULT_CARD_W = 280;
const DEFAULT_GAP = 24;
const DEFAULT_STEP = DEFAULT_CARD_W + DEFAULT_GAP;

function getInitialStyles(i: number) {
  return {
    transform: 'none',
    opacity: 1,
    zIndex: 1,
  };
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [active, setActive] = useState(0);
  const [mx, setMx] = useState(70);
  const [my, setMy] = useState(30);
  const [hovering, setHovering] = useState(false);

  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const stepRef = useRef(DEFAULT_STEP);
  const cardWRef = useRef(DEFAULT_CARD_W);
  const offsetRef = useRef(TOTAL * DEFAULT_STEP);
  const targetOffsetRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);
  const requestRef = useRef<number | null>(null);

  // Speed: pixels per frame.
  const speed = 0.5;

  /* ── cursor spotlight ── */
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMx(((e.clientX - rect.left) / rect.width) * 100);
    setMy(((e.clientY - rect.top) / rect.height) * 100);
  }, []);

  /* ── handle window resize and layout configuration ── */
  useEffect(() => {
    const updateSize = () => {
      const isMobile = window.innerWidth <= 768;
      const w = isMobile ? 240 : 280;
      const gap = 24;
      const oldStep = stepRef.current;
      const newStep = w + gap;

      cardWRef.current = w;
      stepRef.current = newStep;

      // Rescale offset dynamically to prevent jumpy layouts
      offsetRef.current = (offsetRef.current / oldStep) * newStep;
      if (targetOffsetRef.current !== null) {
        targetOffsetRef.current = (targetOffsetRef.current / oldStep) * newStep;
      }
    };

    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  /* ── infinite marquee scroller ── */
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = Math.min(time - lastTime, 50);
      lastTime = time;

      const stepVal = stepRef.current;
      const stepPixels = (speed * delta) / 16.666;

      if (targetOffsetRef.current !== null) {
        const diff = targetOffsetRef.current - offsetRef.current;
        offsetRef.current += diff * 0.08;
        if (Math.abs(diff) < 0.2) {
          offsetRef.current = targetOffsetRef.current;
          targetOffsetRef.current = null;
        }
      } else if (!isHoveredRef.current) {
        offsetRef.current += stepPixels;
      }

      // Wrap around seamlessly using copies [TOTAL * STEP, 2 * TOTAL * STEP)
      const minOffset = TOTAL * stepVal;
      const maxOffset = 2 * TOTAL * stepVal;
      if (offsetRef.current >= maxOffset) {
        offsetRef.current -= TOTAL * stepVal;
        if (targetOffsetRef.current !== null) {
          targetOffsetRef.current -= TOTAL * stepVal;
        }
      } else if (offsetRef.current < minOffset) {
        offsetRef.current += TOTAL * stepVal;
        if (targetOffsetRef.current !== null) {
          targetOffsetRef.current += TOTAL * stepVal;
        }
      }

      // 1. Update track element transform
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(calc(50vw - ${cardWRef.current / 2}px - ${offsetRef.current}px), 0, 0)`;
      }

      // 2. Keep card styles uniform and let CSS handle hover transformations
      for (let i = 0; i < TRIPLED_TOTAL; i++) {
        const cardEl = cardRefs.current[i];
        if (cardEl) {
          cardEl.style.transform = '';
          cardEl.style.opacity = '1';
          cardEl.style.zIndex = '1';
          cardEl.classList.remove('why-card--active');
        }
      }

      // 3. Keep dot active pagination in sync
      const positiveOffset = offsetRef.current % (TOTAL * stepVal);
      const closestIndex = Math.round(positiveOffset / stepVal) % TOTAL;
      if (closestIndex !== activeRef.current) {
        setActive(closestIndex);
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const goNext = () => {
    const stepVal = stepRef.current;
    const current = offsetRef.current;
    targetOffsetRef.current = Math.round(current / stepVal) * stepVal + stepVal;
  };

  const goPrev = () => {
    const stepVal = stepRef.current;
    const current = offsetRef.current;
    targetOffsetRef.current = Math.round(current / stepVal) * stepVal - stepVal;
  };

  const tripledCards = [...CARDS, ...CARDS, ...CARDS];

  return (
    <section
      id="why-kp"
      ref={sectionRef}
      aria-label="Why Rahul B. Kavale &amp; Co."
      className={`why-kp${hovering ? ' is-hovering' : ''}`}
      onMouseMove={onMouseMove}
      onMouseEnter={() => {
        setHovering(true);
      }}
      onMouseLeave={() => {
        setHovering(false);
      }}
    >
      {/* ── Plain backdrop ── */}
      <div className="why-kp__backdrop" aria-hidden="true" />

      {/* ── Head ── */}
      <div className="why-kp__head relative">
        {/* Decorative Grid of Small Squares fading from less visible (left) to more visible (right) */}
        <div
          className="absolute right-0 top-0 bottom-0 w-72 sm:w-96 md:w-[480px] pointer-events-none z-0 overflow-hidden flex items-center justify-end"
          aria-hidden="true"
        >
          <div
            className="grid grid-cols-8 gap-2.5 sm:gap-3.5 p-4"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,1) 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,1) 100%)'
            }}
          >
            {Array.from({ length: 48 }).map((_, i) => {
              const col = i % 8;
              const opacity = 0.02 + (col / 7) * 0.20; // Subtle & elegant: 2% to 22% max opacity
              return (
                <div
                  key={i}
                  className="w-5 h-5 sm:w-7 sm:h-7 rounded-none bg-[#2251ff]"
                  style={{ opacity }}
                />
              );
            })}
          </div>
        </div>

        <div className="why-kp__head-left relative z-10">
          <h2 className="why-kp__heading">
            About the Firm
          </h2>
          <p className="why-kp__sub">
            Established in Pune, Maharashtra, Rahul B. Kavale &amp; Co. is a chartered accountancy practice governed by ICAI regulatory standards, providing direct taxation, GST advisory, statutory auditing, and corporate secretarial governance.
          </p>
        </div>
        <a
          href="/about-us"
          className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer relative z-10 shrink-0 mt-2"
        >
          <span>About the Firm</span>
          <svg className="w-4 h-4 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>

      {/* ── Carousel viewport ── */}
      <div
        className="why-kp__viewport"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        <div
          className="why-kp__track"
          ref={trackRef}
          style={{
            transform: `translate3d(calc(50vw - 140px - 1520px), 0, 0)`,
          }}
        >
          {tripledCards.map((card, i) => {
            const initialStyles = getInitialStyles(i);
            const IconComp = card.icon;
            return (
              <article
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="why-card group relative overflow-hidden rounded-none bg-white px-5 py-5 sm:px-6 sm:py-6 shadow-xs hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[195px]"
                style={initialStyles}
                onClick={() => {
                  targetOffsetRef.current = i * stepRef.current;
                }}
              >
                {/* Content Layer */}
                <div className="relative z-10 w-full">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#2251ff] tracking-tight leading-snug mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal w-full">
                    {card.desc}
                  </p>
                </div>

                {/* Big Bottom Right Icon matching the template image */}
                <div className="absolute -bottom-2 -right-2 text-[#2251ff]/30 group-hover:text-[#2251ff]/50 group-hover:scale-105 transition-all duration-300 pointer-events-none z-0">
                  <IconComp size={76} strokeWidth={1.6} />
                </div>
              </article>
            );
          })}
        </div>
      </div>




      {/* ── Styles ── */}
      <style>{`
        /* ══════════════════════════════════════════════════════════════
           WHY SECTION — light, dotted radial, centre-focused carousel
        ══════════════════════════════════════════════════════════════ */
        .why-kp {
          position: relative;
          width: 100%;
          padding: 5rem 0 3.5rem;
          background: #f8fafc;
          overflow: hidden;
          isolation: isolate;
        }

        /* ── Watermark 8 with inner & outer blue border outline ── */
        .why-kp__watermark-8 {
          color: rgba(34, 81, 255, 0.04);
          -webkit-text-stroke: 3.5px #2251ff;
          opacity: 0.35;
          paint-order: stroke fill;
        }

        /* ── Backdrop ── */
        .why-kp__backdrop {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          /* Mask so the dots fade out toward the left */
          mask-image: radial-gradient(ellipse 60% 80% at 80% 40%, black 25%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 60% 80% at 80% 40%, black 25%, transparent 80%);
        }

        .why-kp__radial {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-size: 16px 16px;
        }

        /* Soft, square dot grid format */
        .why-kp__radial--soft {
          background-image: radial-gradient(circle, rgba(34, 81, 255, 0.15) 2.2px, transparent 2.2px);
          opacity: 0.55;
        }

        /* Spotlight mask container (locks the cursor mask location in place) */
        .why-kp__spotlight-mask {
          position: absolute;
          inset: 0;
          mask-image: radial-gradient(280px circle at var(--mx, 70%) var(--my, 30%), black 0%, transparent 100%);
          -webkit-mask-image: radial-gradient(280px circle at var(--mx, 70%) var(--my, 30%), black 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }
        .why-kp.is-hovering .why-kp__spotlight-mask {
          opacity: 1;
        }

        /* Sharp, gold-accented dots inside spotlight mask */
        .why-kp__radial--sharp {
          background-image: radial-gradient(circle, var(--accent) 2.2px, transparent 2.2px);
          width: 100%;
          height: 100%;
        }

        /* Soft cursor spotlight glow */
        .why-kp__spotlight-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            280px circle at var(--mx, 70%) var(--my, 30%),
            rgba(34, 81, 255, 0.08) 0%,
            transparent 100%
          );
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }
        .why-kp.is-hovering .why-kp__spotlight-glow {
          opacity: 1;
        }

        /* ── Head ── */
        .why-kp__head {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 32px;
          max-width: 1320px;
          margin: 0 auto clamp(40px, 5vw, 64px);
          padding: 0 3.5rem;
        }
        .why-kp__head-left { max-width: 520px; }

        .why-kp__heading {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(30px, 4vw, 52px);
          font-weight: 800;
          line-height: 1.08;
          margin: 0 0 1rem;
          background: linear-gradient(90deg, var(--accent), #111827, #0029b3, var(--accent));
          background-size: 300% 100%;
          animation: shineGrad 24s linear infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }
        .why-kp__heading-arrow {
          font-size: 0.65em;
          color: var(--accent);
          display: inline-block;
        }
        .why-kp__sub {
          font-size: 15px;
          color: #475569;
          line-height: 1.7;
          margin: 0;
        }

        .why-kp__chip {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.4rem;
          border: 1.5px solid #2251ff;
          border-radius: 99px;
          color: #ffffff;
          background: #2251ff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
          margin-top: 0.4rem;
          box-shadow: 0 4px 14px rgba(34, 81, 255, 0.25);
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .why-kp__chip:hover {
          transform: translateY(-2px);
          background: #0B1E36;
          border-color: #0B1E36;
          color: #ffffff;
          box-shadow: 0 6px 20px rgba(11, 30, 54, 0.3);
        }
        .why-kp__chip-arrow { font-size: 1.1em; }

        /* ── Carousel viewport ── */
        .why-kp__viewport {
          position: relative;
          z-index: 1;
          overflow: hidden;
          padding: 1rem 0 1.5rem;
          /* fade edges */
          mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
        }

        .why-kp__track {
          display: flex;
          gap: 28px;
          width: max-content;
          will-change: transform;
        }

        /* ── Card (Clean, borderless with elegant depth) ── */
        .why-card {
          position: relative;
          overflow: hidden;
          width: 280px;
          flex-shrink: 0;
          background: #ffffff;
          border: none;
          border-radius: 0px;
          padding: 22px 24px 24px 24px;
          cursor: pointer;
          transition: transform 0.4s var(--ease-butter), background 0.4s var(--ease-butter), box-shadow 0.4s var(--ease-butter);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
          will-change: transform, opacity;
        }
        .why-card:hover {
          transform: translateY(-6px);
          background: #ffffff;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
        }

        .why-card__title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: 19px;
          font-weight: 700;
          color: #111827;
          margin: 0 0 10px 0;
          padding: 0;
          transition: color 0.4s var(--ease-butter);
        }
        .why-card:hover .why-card__title {
          color: var(--accent);
          text-decoration: underline;
        }
        .why-card__arrow {
          color: var(--accent);
          margin-left: 6px;
          display: inline-block;
          transition: transform 0.3s ease;
        }
        .why-card:hover .why-card__arrow {
          transform: translateX(4px);
        }
        .why-card__desc {
          font-size: 13.5px;
          color: #475569;
          line-height: 1.65;
          margin: 0;
          padding: 0;
          transition: color 0.4s var(--ease-butter);
        }

        /* ── Nav ── */
        .why-kp__nav {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 2rem;
        }

        .why-kp__arrow {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #e2e8f0;
          background: #fff;
          color: #64748b;
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.25s, border-color 0.25s, color 0.25s;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .why-kp__arrow:hover {
          background: #0f2d59;
          border-color: #0f2d59;
          color: #fff;
        }

        .why-kp__pagination {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .why-kp__dot {
          width: 20px;
          height: 3px;
          border-radius: 99px;
          border: none;
          background: #e2e8f0;
          cursor: pointer;
          padding: 0;
          transition: background 0.3s ease, width 0.3s ease;
        }
        .why-kp__dot:hover {
          background: #0f2d59;
        }
        .why-kp__dot.active {
          background: #0f2d59;
          width: 32px;
        }
        .why-kp__dot.active:hover {
          background: #0f2d59;
        }
        @keyframes shineGrad {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 150% 50%; }
          100% { background-position: 300% 50%; }
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .why-kp { padding: 3.5rem 0 3rem; }
          .why-kp__head {
            flex-direction: column;
            padding: 0 1.5rem;
            margin-bottom: 2rem;
          }
          .why-card { width: 270px; }
        }
      `}</style>
    </section>
  );
}
