'use client';

import React from 'react';

/* ─── Component ─────────────────────────────────────────────────────── */
export default function ScrollBanner() {
  return (
    <div className="sb-root">

      {/* ── 1. About Us statement ── */}
      <div className="sb-stmt-wrap">
        <div className="sb-stmt-label"><span>About Us</span></div>
        <div className="sb-stmt-body">
          <p className="sb-stmt-para">
            Rahul B. Kavale &amp; Co. is an Accounting, Auditing &amp; Consulting
            firm with a well-established network of financial experts across India.
            Our motto &lsquo;Excellence in Accountancy &amp; Taxation&rsquo; reflects
            our value-added approach in delivering sound financial solutions while we
            partner with you in your journey of growth. With our experience
            of 8&nbsp;years, we deliver a wide range of professional services in the
            areas of Assurance, Accounting &amp; Advisory to reputed &amp; listed
            companies from various industries across the globe.
          </p>
          <a
            href="/about-us"
            className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
          >
            <span>Learn more</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </div>


      {/* ── Styles ── */}
      <style>{`
        .sb-root { background: #ffffff; }
 
        /* ── About Us statement ────────────────── */
        .sb-stmt-wrap {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 2rem 4rem;
          padding: 1.5rem 6rem 3rem;
          max-width: 1280px;
          margin: 0 auto;
          background: #ffffff;
          align-items: start;
        }
        .sb-stmt-label span {
          font-size: 38px;
          font-weight: 700;
          font-family: var(--font-serif), Georgia, serif;
          background: linear-gradient(90deg, var(--accent), #111827, #0029b3, var(--accent));
          background-size: 300% 100%;
          animation: shineGrad 24s linear infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1.1;
          display: block;
          letter-spacing: -0.01em;
        }
        .sb-stmt-para {
          font-size: 17px;
          line-height: 1.75;
          color: #475569;
          margin: 0 0 2rem 0;
          max-width: 640px;
        }
        .sb-stmt-btn {
          display: inline-block;
          background: #2251ff;
          border: 1.5px solid #2251ff;
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.85rem 2rem;
          border-radius: 999px;
          text-decoration: none;
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
          box-shadow: 0 4px 14px rgba(34,81,255,0.25);
        }
        .sb-stmt-btn:hover {
          transform: translateY(-2px);
          background: #0B1E36;
          border-color: #0B1E36;
          color: #ffffff;
          box-shadow: 0 6px 20px rgba(11,30,54,0.3);
        }
        @keyframes shineGrad {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 150% 50%; }
          100% { background-position: 300% 50%; }
        }
 
        /* ── Responsive ── */
        @media (max-width: 768px) {
          .sb-stmt-wrap { grid-template-columns: 1fr; padding: 2.5rem 1.5rem 3rem; gap: 1.5rem; }
          .sb-stmt-label span { font-size: 28px; }
        }
      `}</style>
    </div>
  );
}
