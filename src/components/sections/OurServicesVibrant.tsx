'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

/* ─── Panel data ─────────────────────────────────────────────── */
const PANELS = [
  {
    num: '01',
    eyebrow: 'Overview',
    title: 'Our Capabilities',
    tagline: 'Supporting organizations through every stage of their journey with integrated solutions and trusted professional guidance.',
    explore: '/services',
    items: [
      { label: 'Income Tax Practice', href: '/services/income-tax' },
      { label: 'GST Advisory', href: '/services/gst-services' },
      { label: 'Corporate Law Secretariat', href: '/services/corporate-law' },
    ],
  },
  {
    num: '02',
    eyebrow: 'Services',
    title: 'Income Tax Practice',
    tagline: 'Defensive assessments, tax planning, statutory audits, registrations, and international taxes.',
    explore: '/services/income-tax',
    items: [
      { label: 'Assessments & Representation', href: '/services/income-tax/assessments' },
      { label: 'Strategic Tax Planning', href: '/services/income-tax/tax-planning' },
      { label: 'Returns & Audit Filing', href: '/services/income-tax/returns-audit' },
      { label: 'TAN, PAN, 12A, 80G Registrations', href: '/services/income-tax/registration' },
      { label: 'International & NRI Taxation', href: '/services/income-tax/international-taxes' },
      { label: 'Audit & Financial Assurance', href: '/services/income-tax/audit-assurance' },
    ],
  },
  {
    num: '03',
    eyebrow: 'Services',
    title: 'GST Services',
    tagline: 'Indirect taxation, returns and audits, representation, and specialized refund applications.',
    explore: '/services/gst-services',
    items: [
      { label: 'GST Registration & Return', href: '/services/gst-services/registration-return' },
      { label: 'Assessment & Representation', href: '/services/gst-services/assessment' },
      { label: 'Specialized Audits & Scrutiny', href: '/services/gst-services/specialized-services' },
      { label: 'Refund Applications & Reconciliations', href: '/services/gst-services/other-services' },
    ],
  },
  {
    num: '04',
    eyebrow: 'Services',
    title: 'Corporate Law & Secretariat',
    tagline: 'Business incorporation, annual compliances, drafting of resolutions, and trademark filings.',
    explore: '/services/corporate-law',
    items: [
      { label: 'Company & LLP Incorporation', href: '/services/corporate-law/incorporation' },
      { label: 'Annual Compliances & Filings', href: '/services/corporate-law/annual-compliance' },
      { label: 'Corporate Drafting & Deeds', href: '/services/corporate-law/drafting' },
      { label: 'MCA ROC Amendments', href: '/services/corporate-law/amendments' },
      { label: 'Trademark & Copyright Services', href: '/services/corporate-law/trademark-services' },
    ],
  },
];

const PANEL_COUNT = PANELS.length;

/* ─── Reusable useInView hook ────────────────────────────────── */
function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [ref]);

  return isInView;
}

export default function OurServicesVibrant() {
  const headRef = useRef<HTMLDivElement>(null);
  const isHeadInView = useInView(headRef);

  const cardRef0 = useRef<HTMLDivElement>(null);
  const cardRef1 = useRef<HTMLDivElement>(null);
  const cardRef2 = useRef<HTMLDivElement>(null);
  const cardRef3 = useRef<HTMLDivElement>(null);

  const isCard0InView = useInView(cardRef0);
  const isCard1InView = useInView(cardRef1);
  const isCard2InView = useInView(cardRef2);
  const isCard3InView = useInView(cardRef3);

  const cardRefs = [cardRef0, cardRef1, cardRef2, cardRef3];
  const cardInViews = [isCard0InView, isCard1InView, isCard2InView, isCard3InView];

  return (
    <section id="our-solutions" aria-labelledby="services-heading" className="vib__section">
      <div className="vib__container">
        
        {/* Section Header */}
        <div 
          ref={headRef} 
          className={`vib__head vib__reveal ${isHeadInView ? 'revealed' : ''}`}
        >
          <span className="vib__eyebrow">Capabilities</span>
          <h2 id="services-heading" className="vib__title-main">
            Our Practice Areas &amp; Capabilities
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="vib__grid">
          {PANELS.map((panel, idx) => {
            const isRevealed = cardInViews[idx];
            return (
              <article
                key={panel.num}
                ref={cardRefs[idx]}
                className={`vib__card vib__reveal card-${idx} ${isRevealed ? 'revealed' : ''}`}
                style={{
                  transitionDelay: `${idx * 80}ms`
                }}
              >
                <ShineBorder
                  borderWidth={3}
                  duration={30}
                  shineColor={["var(--accent)", "#ffffff", "#0029b3", "var(--accent)"]}
                />
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <span className="vib__card-eyebrow">{panel.eyebrow}</span>
                    <h3 className="vib__card-title">{panel.title}</h3>
                    <p className="vib__card-tagline">{panel.tagline}</p>
                  </div>

                  <div className="vib__card-content">
                    <ul className={`vib__items-list ${panel.items.length > 3 ? 'two-col' : ''}`} role="list">
                      {panel.items.map((item) => (
                        <li key={item.label} className="vib__item">
                          <a
                            href={item.href}
                            className="vib__item-link"
                            aria-label={item.label}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight
                              className="vib__item-arrow"
                              size={14}
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={panel.explore}
                    className="vib__explore"
                    aria-label={`Explore ${panel.title} capabilities`}
                  >
                    Explore Capabilities <span className="vib__explore-arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ── Styles ── */}
      <style>{`
        .vib__section {
          background: #ffffff;
          padding: 8rem 0;
          color: #111827;
          overflow: hidden;
        }
        .vib__container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .vib__head {
          max-width: 800px;
          margin-bottom: 4rem;
        }
        .vib__eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent);
          display: block;
          margin-bottom: 12px;
        }
        .vib__title-main {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(32px, 4.5vw, 56px);
          font-weight: 800;
          line-height: 1.1;
          color: #111827;
          margin: 0;
        }
        
        /* Reveal Animation Base */
        .vib__reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 500ms cubic-bezier(0.16, 1, 0.3, 1),
                      transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }
        .vib__reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }

        /* Bento Grid */
        .vib__grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 24px;
        }

        .vib__card {
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 0px;
          padding: 3rem 2.5rem;
          display: flex;
          flex-direction: column;
          position: relative;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      background 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .vib__card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(34, 81, 255, 0.08);
        }

        /* Asymmetric Bento Layout */
        @media (min-width: 1024px) {
          .card-0 { grid-column: span 4; }
          .card-1 { grid-column: span 8; }
          .card-2 { grid-column: span 8; }
          .card-3 { grid-column: span 4; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .card-0 { grid-column: span 6; }
          .card-1 { grid-column: span 6; }
          .card-2 { grid-column: span 6; }
          .card-3 { grid-column: span 6; }
        }
        @media (max-width: 767px) {
          .vib__card { grid-column: span 12; }
        }

        /* Card Content Styles */
        .vib__card-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent);
          display: block;
          margin-bottom: 8px;
        }
        .vib__card-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 700;
          color: #111827;
          margin: 0 0 12px;
          line-height: 1.2;
        }
        .vib__card-tagline {
          font-size: clamp(14px, 1.2vw, 16px);
          color: #475569;
          line-height: 1.5;
          margin: 0;
          max-width: 480px;
        }

        /* Bullet List in Bento Cards */
        .vib__items-list {
          list-style: none;
          padding: 0;
          margin: 2.5rem 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .vib__items-list.two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px 24px;
        }
        @media (max-width: 640px) {
          .vib__items-list.two-col {
            grid-template-columns: 1fr;
          }
        }
        .vib__item {
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          padding-bottom: 8px;
        }
        .vib__item-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #475569;
          text-decoration: none;
          font-size: clamp(13px, 1.1vw, 15px);
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .vib__item-link:hover {
          color: var(--accent);
        }
        .vib__item-arrow {
          opacity: 0;
          transform: translate(-3px, 3px);
          transition: opacity 0.2s ease, transform 0.2s ease;
          color: var(--accent);
          flex-shrink: 0;
        }
        .vib__item-link:hover .vib__item-arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        .vib__explore {
          font-size: 14px;
          font-weight: 600;
          color: var(--accent);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: auto;
          transition: gap 0.25s ease;
        }
        .vib__explore:hover {
          gap: 14px;
        }
        .vib__explore-arrow {
          transition: transform 0.25s ease;
        }
        .vib__explore:hover .vib__explore-arrow {
          transform: translateX(4px);
        }
        .vib__item-link:focus-visible,
        .vib__explore:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
          border-radius: 4px;
        }
        .vib__item-link:focus:not(:focus-visible),
        .vib__explore:focus:not(:focus-visible) {
          outline: none;
        }
      `}</style>
    </section>
  );
}
