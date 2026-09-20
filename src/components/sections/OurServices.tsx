'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const PANELS = [
  {
    num: '01',
    label: 'Income Tax',
    title: 'Income Tax Practice & Advisory',
    tagline: 'Defensive scrutiny assessments, corporate tax planning, statutory audits, registrations, and NRI taxation.',
    href: '/services/income-tax',
    items: [
      { label: 'Income Tax Return (ITR) Filing',         href: '/services/income-tax/itr-filing' },
      { label: 'Corporate Tax Planning & Strategy',      href: '/services/income-tax/corporate-tax-planning' },
      { label: 'Income Tax Audit (Form 3CA/3CD)',        href: '/services/income-tax/income-tax-audit' },
      { label: 'Tax Scrutiny & Notice Representation',   href: '/services/income-tax/assessing-officer' },
      { label: 'TDS & TCS Return Compliance',            href: '/services/income-tax/tds-tcs-filing' },
      { label: 'NRI Taxation & Cross-Border Advisory',   href: '/services/income-tax/nri-taxation' },
      { label: 'Trust & NGO Audit Services (12A/80G)',   href: '/services/income-tax/trust-audit' },
      { label: 'Appeals Before CIT(A) & ITAT',           href: '/services/income-tax/cit-appeals' },
    ],
  },
  {
    num: '02',
    label: 'GST Advisory',
    title: 'Goods & Services Tax (GST)',
    tagline: 'Indirect taxation, monthly returns, departmental scrutiny, GSTAT appeals, and input tax credit reconciliations.',
    href: '/services/gst-services',
    items: [
      { label: 'GST Registration & Amendments',                  href: '/services/gst-services/gst-registration' },
      { label: 'Regular Monthly GST Returns (GSTR-1 / 3B)',      href: '/services/gst-services/regular-gst-returns' },
      { label: 'Annual GST Return & Reconciliation (GSTR-9/9C)', href: '/services/gst-services/gst-reconciliation-gstr-9c' },
      { label: 'GST Audit & Scrutiny Defense',                   href: '/services/gst-services/gst-audit' },
      { label: 'GSTAT Appeal & High Representation',             href: '/services/gst-services/gstat-appeals' },
      { label: 'GST Refund Application & Processing',            href: '/services/gst-services/gst-refund-application' },
      { label: 'GST Notice Reply & Legal Scrutiny',              href: '/services/gst-services/regular-gst-scrutiny' },
      { label: 'E-Way Bill & E-Invoicing Integration',           href: '/services/gst-services/e-invoice-registration' },
    ],
  },
  {
    num: '03',
    label: 'Corporate Law',
    title: 'Corporate Law & Secretarial Practice',
    tagline: 'Business valuation, XBRL filings, company incorporation, annual MCA compliance, and intellectual property.',
    href: '/services/corporate-law',
    items: [
      { label: 'Business Valuation & Valuer Reports',              href: '/services/corporate-law/business-valuation' },
      { label: 'XBRL Filing & MCA Compliance (AOC-4)',             href: '/services/corporate-law/xbrl-filing' },
      { label: 'Private Limited Company Incorporation',            href: '/services/corporate-law/private-limited-incorporation' },
      { label: 'Patent & Copyright Registration',                  href: '/services/corporate-law/patent-registration' },
      { label: 'MSME & Udyam Advisory (Sec 43B(h))',              href: '/services/corporate-law/msme-registration' },
      { label: 'Import-Export Code (IEC) Registration',            href: '/services/corporate-law/iec-registration' },
      { label: 'Trademark & Brand Name Registration',              href: '/services/corporate-law/brand-name-registration' },
      { label: 'Limited Liability Partnership (LLP) Registration', href: '/services/corporate-law/llp-registration' },
    ],
  },
];

export default function OurServices() {
  return (
    <section id="our-solutions" className="os-section">
      <div className="os-container">
        
        {/* ── Section header matching user reference image ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4 border-b border-slate-200/80 pb-3">
          <div className="md:w-1/2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-slate-900 tracking-tight leading-tight">
              Services <span className="relative inline-block"><em className="text-[#2251ff] not-italic">We Provide</em></span>
            </h2>
          </div>
          <div className="md:w-1/2 flex flex-col items-start md:items-end justify-between gap-3">
            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
              Supporting organizations through every stage of their journey with integrated solutions and trusted professional guidance.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
            >
              <span>View All Services</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* ── 3-Column Grid ── */}
        <div className="os-grid">
          {PANELS.map((panel) => (
            <div key={panel.num} className="os-card">
              {/* Background Watermark Number */}
              <div className="os-card-bg-num" aria-hidden="true">{panel.num}</div>
              
              {/* Card content header */}
              <div className="os-card-header">
                <h3 className="os-card-title">{panel.title}</h3>
                <p className="os-card-tagline">{panel.tagline}</p>
              </div>

              <div className="os-card-divider" />

              {/* Items List */}
              <ul className="os-card-list">
                {panel.items.map((item) => (
                  <li key={item.label} className="os-card-item">
                    <a href={item.href}>
                      <span>{item.label}</span>
                      <span className="os-item-arrow">→</span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* Card CTA */}
              <div className="os-card-footer">
                <a href={panel.href} className="os-explore">
                  Explore {panel.label}
                  <span className="os-explore-arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Styles ── */}
      <style>{`
        .os-section {
          background: #f8fafc;
          color: #0f172a;
          padding: 80px 2rem;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
        }

        .os-container {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }

        /* ── Header ── */
        .os-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto;
        }
        .os-eyebrow {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgb(34, 81, 255);
          display: block;
          margin-bottom: 12px;
        }
        .os-heading {
          font-family: var(--font-serif), 'Georgia', serif;
          font-size: clamp(32px, 3.5vw, 48px);
          font-weight: 700;
          line-height: 1.2;
          color: #0f172a;
          margin: 0 0 16px 0;
        }
        .os-heading em {
          font-style: italic;
          color: rgb(34, 81, 255);
        }
        .os-subheading {
          font-size: 16px;
          line-height: 1.6;
          color: #64748b;
          margin: 0;
        }

        /* ── Grid ── */
        .os-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        /* ── Card (Light Theme, No Background Image) ── */
        .os-card {
          position: relative;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 0px;
          padding: 24px 28px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease;
        }
        .os-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.08);
          border-color: rgba(34, 81, 255, 0.3);
        }

        .os-card-header {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }

        /* Watermark style - right side centered */
        .os-card-bg-num {
          position: absolute;
          right: -10px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 150px;
          font-weight: 900;
          color: rgba(34, 81, 255, 0.08);
          line-height: 0.8;
          font-family: var(--font-serif), 'Georgia', serif;
          pointer-events: none;
          user-select: none;
          z-index: 0;
          transition: color 0.3s ease, transform 0.3s ease;
        }
        .os-card:hover .os-card-bg-num {
          color: rgba(34, 81, 255, 0.16);
          transform: translateY(-50%) scale(1.05);
        }

        .os-card-num {
          font-size: 14px;
          font-weight: 800;
          color: rgb(34, 81, 255);
          opacity: 0.8;
          letter-spacing: 0.1em;
        }
        .os-card-title {
          font-family: var(--font-serif), 'Georgia', serif;
          font-size: 20px; /* Slightly compressed title size to fit side layout */
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          line-height: 1.25;
        }
        .os-card-tagline {
          font-size: 13px;
          line-height: 1.45;
          color: #64748b; /* slate-500 */
          margin: 0;
        }

        .os-card-divider {
          position: relative;
          z-index: 1;
          height: 1px;
          background: #f1f5f9;
          width: 100%;
          margin-bottom: 16px;
        }

        /* ── Compact Sub-Options List ── */
        .os-card-list {
          position: relative;
          z-index: 1;
          list-style: none;
          padding: 0;
          margin: 0 0 16px 0;
          display: flex;
          flex-direction: column;
          gap: 0px;
          flex: 1;
        }
        .os-card-item {
          border-bottom: 1px solid #f8fafc;
        }
        .os-card-item a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 0;
          font-size: 13px;
          font-weight: 500;
          color: #475569; /* slate-600 */
          text-decoration: none;
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .os-card-item a:hover {
          color: rgb(34, 81, 255);
          padding-left: 4px;
        }
        .os-item-arrow {
          font-size: 13px;
          opacity: 0;
          transform: translateX(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .os-card-item a:hover .os-item-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* ── Explore Button ── */
        .os-explore {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgb(34, 81, 255);
          text-decoration: none;
          transition: all 0.25s ease;
          padding: 10px 20px;
          border: 1.5px solid rgba(34, 81, 255, 0.2);
          border-radius: 100px;
          background: rgba(34, 81, 255, 0.02);
          width: 100%;
        }
        .os-explore:hover {
          background: rgb(34, 81, 255);
          color: #ffffff;
          border-color: rgb(34, 81, 255);
          box-shadow: 0 8px 24px rgba(34, 81, 255, 0.15);
        }
        .os-explore-arrow {
          display: inline-block;
          transition: transform 0.25s ease;
        }
        .os-explore:hover .os-explore-arrow {
          transform: translateX(4px);
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .os-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }
        @media (max-width: 768px) {
          .os-section {
            padding: 60px 1.25rem;
          }
          .os-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .os-card {
            padding: 28px;
          }
        }
      `}</style>
    </section>
  );
}
