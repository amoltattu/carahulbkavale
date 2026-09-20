'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';


const testimonials = [
  {
    quote: 'During our Series-A cross-border fundraising cycle, the firm managed the FEMA FDI compliances efficiently. Their shares valuation certifications and statutory advice were airtight, assuring our offshore venture fund partners.',
    designation: 'Founder & CEO',
    company: 'Pinnacle SaaS Systems',
    sector: 'Information Technology & Software Exports',
    initials: 'KG',
  },
  {
    quote: 'Rahul B. Kavale & Co. transformed our GSTR reconciliation workflows. Their diligent input tax matching and representation helped us successfully recover significant blocked credits and resolve long-standing disputes.',
    designation: 'Chief Financial Officer',
    company: 'Astra Manufacturing Corp.',
    sector: 'Industrial Manufacturing & Supply Chain',
    initials: 'SP',
  },
  {
    quote: 'We engaged the firm for a full asset depreciation and internal system control review. Their operational auditing helped optimize internal system controls across our 12 clinical centers. They act as strategic partners, not just accountants.',
    designation: 'Managing Director',
    company: 'Sanctuary Diagnostics Labs',
    sector: 'Healthcare & Clinical Diagnostic Services',
    initials: 'AD',
  },
  {
    quote: 'Navigating agricultural tax exemptions, warehouse compliances, and seasonal GST cycles requires expert hands. Rahul B. Kavale & Co. structured our LLP compliance strategy flawlessly, allowing us to focus on growth.',
    designation: 'Founder',
    company: 'Yashodeep Agro LLP Pune',
    sector: 'Agro-processing, Warehousing & Supply Chain',
    initials: 'AC',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => { setDirection(1);  setActiveIdx(p => (p + 1) % testimonials.length); };
  const prev = () => { setDirection(-1); setActiveIdx(p => (p - 1 + testimonials.length) % testimonials.length); };

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, activeIdx]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 30 : -30, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d < 0 ? 30 : -30, opacity: 0 }),
  };

  const item = testimonials[activeIdx];

  return (
    <section className="tms-section">
      <div className="tms-grid">
        
        {/* LEFT COLUMN — Brand / Trust Accent Card (Dark Theme) */}
        <div className="tms-left-panel">
          <div className="tms-left-card">
            <h2 className="tms-heading">
              What Our<br />
              Partners Say <span className="relative inline-block pb-1.5"><em>About Us</em><span className="absolute left-0 bottom-0 w-full h-1 bg-[#2251ff] rounded-full" /></span>
            </h2>
            <p className="tms-left-desc mt-6">
              We stand behind high-growth companies, ensuring robust compliance and financial resilience across sectors.
            </p>

            {/* 4.9★ Google Reviews Embed Badge */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3.5 bg-white/5 p-4 rounded-none border border-white/10">
              <div className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-amber-400 font-bold text-sm">
                  <span>4.9 / 5.0</span>
                  <div className="flex text-amber-400">
                    ★★★★★
                  </div>
                </div>
                <span className="text-[11px] text-slate-300 font-medium block">
                  120+ Verified Client Reviews on Google
                </span>
              </div>
            </div>
          </div>
          
          <div className="tms-left-bg-pattern" />
        </div>

        {/* RIGHT COLUMN — Partner Testimonials & Reviews */}
        <div className="tms-right-panel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="tms-quote-box">
            <span className="tms-watermark-quote" aria-hidden="true">“</span>
            
            <div className="tms-slider-container">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIdx}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="tms-slide-block"
                >
                  <blockquote className="tms-quote-text">
                    “{item.quote}”
                  </blockquote>

                  <div className="tms-author-row pt-4 border-t border-slate-200/80">
                    <div className="tms-avatar">
                      {item.initials}
                    </div>
                    <div className="tms-author-meta">
                      <h4 className="tms-name">{item.designation}</h4>
                      <p className="tms-role">
                        <strong className="tms-company">{item.company}</strong>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-200/80">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-[#2251ff] hover:border-[#2251ff] hover:text-white flex items-center justify-center transition-all shadow-xs group cursor-pointer shrink-0"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-[#2251ff] hover:border-[#2251ff] hover:text-white flex items-center justify-center transition-all shadow-xs group cursor-pointer shrink-0"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Styles */}
      <style>{`
        .tms-section {
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
          overflow: hidden;
          position: relative;
        }

        .tms-grid {
          display: grid;
          grid-template-columns: 1.1fr 1.9fr;
          min-height: 400px;
        }

        /* ── LEFT PANEL ── */
        .tms-left-panel {
          background: #ffffff;
          color: #ffffff;
          padding: 60px 4rem;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        .tms-left-card {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 380px;
          background: #0B1E36;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0px;
          padding: 32px 28px;
          box-shadow: 0 10px 30px rgba(11, 30, 54, 0.15);
        }
        .tms-eyebrow {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: rgb(120, 150, 255);
        }
        .tms-heading {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(28px, 2.5vw, 42px);
          font-weight: 700;
          line-height: 1.2;
          color: #ffffff;
          margin: 0;
        }
        .tms-heading em {
          font-style: italic;
          color: rgb(120, 150, 255);
        }
        .tms-left-desc {
          font-size: 14px;
          line-height: 1.6;
          color: #94a3b8;
          margin: 0;
        }

        /* Trust Stats */
        .tms-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 16px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .tms-stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .tms-stat-val {
          font-family: var(--font-serif), Georgia, serif;
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }
        .tms-stat-lbl {
          font-size: 11px;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .tms-left-bg-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.05;
          background-image: radial-gradient(#0f172a 1px, transparent 1px);
          background-size: 20px 20px;
          z-index: 1;
        }

        /* ── RIGHT PANEL (Light Panel) ── */
        .tms-right-panel {
          background: #f8fafc;
          padding: 60px 5rem;
          display: flex;
          align-items: center;
        }
        .tms-quote-box {
          width: 100%;
          max-width: 720px;
          position: relative;
        }
        .tms-watermark-quote {
          position: absolute;
          top: -40px;
          left: -20px;
          font-family: var(--font-serif), Georgia, serif;
          font-size: 140px;
          font-weight: 900;
          color: rgba(34, 81, 255, 0.18);
          line-height: 1;
          pointer-events: none;
          user-select: none;
        }

        /* Slider elements */
        .tms-slider-container {
          min-height: 200px;
          display: flex;
          align-items: center;
          position: relative;
          z-index: 2;
        }
        .tms-slide-block {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .tms-quote-text {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(15px, 1.3vw, 18px);
          line-height: 1.6;
          color: #0f172a;
          margin: 0;
        }

        /* Author Info */
        .tms-author-row {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .tms-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgb(34, 81, 255);
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(34, 81, 255, 0.1);
          flex-shrink: 0;
        }
        .tms-author-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .tms-name {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }
        .tms-role {
          font-size: 12px;
          color: #64748b;
          margin: 0;
          font-weight: 500;
        }
        .tms-role-sep {
          color: #e2e8f0;
          margin: 0 4px;
        }
        .tms-company {
          color: rgb(34, 81, 255);
          font-weight: 600;
        }

        /* Controls row */
        .tms-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid #e2e8f0;
          position: relative;
          z-index: 2;
        }
        .tms-dots {
          display: flex;
          gap: 6px;
        }
        .tms-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #cbd5e1;
          border: none;
          cursor: pointer;
          transition: all 0.35s ease;
        }
        .tms-dot.is-active {
          width: 20px;
          border-radius: 3px;
          background: rgb(34, 81, 255);
        }

        .tms-arrows {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .tms-btn {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #475569;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .tms-btn:hover {
          background: rgb(34, 81, 255);
          color: #ffffff;
          border-color: rgb(34, 81, 255);
          box-shadow: 0 4px 10px rgba(34, 81, 255, 0.15);
        }
        .tms-counter {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          font-variant-numeric: tabular-nums;
        }

        /* Responsive Layouts */
        @media (max-width: 991px) {
          .tms-grid {
            grid-template-columns: 1fr;
          }
          .tms-left-panel {
            padding: 60px 2rem;
          }
          .tms-left-content {
            max-width: 100%;
          }
          .tms-right-panel {
            padding: 60px 2rem;
          }
        }
      `}</style>
    </section>
  );
}
