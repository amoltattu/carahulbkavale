'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';
import Breadcrumb from '@/components/Breadcrumb';

// Custom profile/avatar SVG icon fallback for missing assets
const SafeImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`${className} bg-slate-100 flex items-center justify-center text-slate-300 relative`}>
        <svg className="w-16 h-16 opacity-75" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
};

const partners = [
  {
    name: 'CA. Rahul B. Kavale',
    role: 'Founder & Managing Partner',
    practice: 'Statutory & Internal Audit, Tax Planning, Income Tax, GST, Due Diligence, Business & Startup Advisory',
    quals: 'B.Com, FCA, DISA (ICAI)',
    philosophy: '"Excellence in accountancy means protecting what you build."',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60',
    linkedin: 'https://www.linkedin.com/in/rahul-kavale-a1656624a/'
  },
  {
    name: 'CA. Deepak Dukare',
    role: 'Partner',
    practice: 'Indirect Taxation, GST Compliance, Input Tax Optimization & ROC filings',
    quals: 'B.Com, ACA, Grad CWA',
    philosophy: '"GST compliance shouldn\'t be reactive—it should be strategic."',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=60',
    linkedin: 'https://linkedin.com'
  }
];

const directors = [
  {
    name: 'Meera Deshpande',
    role: 'Senior Director',
    practice: 'FEMA Regulatory Inflows, Series-A Capital Valuations, Virtual CFO services',
    quals: 'MBA (Finance), CFA Charterholder',
    philosophy: '"Startups don\'t just need compliance—they need financial architecture."',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    linkedin: 'https://linkedin.com'
  },
  {
    name: 'Anil Kulkarni',
    role: 'Senior Advisor',
    practice: 'Accounting Automation, Cloud ERP configuration (SAP, Zoho Books), Systems Audits',
    quals: 'M.Com, DISA, ERP Certified',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
    linkedin: 'https://linkedin.com'
  }
];

const advisoryNetwork = [
  {
    title: 'Head of Direct Tax & Litigation',
    role: 'Senior Practice Director',
    focus: 'Faceless Assessments, CIT(A) Appeals, ITAT Representation & International Taxation'
  },
  {
    title: 'Head of GST & Scrutiny Advisory',
    role: 'Senior Practice Lead',
    focus: 'Departmental Audits (Sec 65), GSTR-9C Reconciliations & Inverted Duty Refunds'
  },
  {
    title: 'Senior Audit & Assurance Manager',
    role: 'Practice Lead',
    focus: 'Statutory Audits, Internal Financial Controls (IFC), Bank & Concurrent Audits'
  },
  {
    title: 'Head of Corporate Secretarial & MCA',
    role: 'Practice Director',
    focus: 'ROC Compliances, Event-Based Filings, Share Capital Restructuring & Startup Valuations'
  }
];

export default function LeadershipPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .ptr-hero {
          background-color: #ffffff;
          padding: 140px 0 60px 0;
          border-bottom: 1px solid #f3f4f6;
        }
        .ptr-hero__wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
        }
        .ptr-hero__crumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #64748b;
          margin-bottom: 16px;
        }
        .ptr-hero__crumb a {
          color: #111827;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.15s ease;
        }
        .ptr-hero__crumb a:hover {
          color: var(--accent);
        }
        .ptr-hero__title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(38px, 5vw, 56px);
          font-weight: 800;
          color: #111827;
          line-height: 1.1;
          margin-bottom: 20px;
        }
        .ptr-hero__title em {
          font-style: italic;
          font-weight: 300;
          color: var(--accent);
        }
        .ptr-hero__lede {
          font-size: clamp(16px, 1.5vw, 20px);
          line-height: 1.6;
          color: #4a5568;
          max-width: 800px;
        }
        .ptr-hero__lede em {
          font-style: italic;
          color: #111827;
          font-weight: 600;
        }

        /* ptr-founder */
        .ptr-founder {
          padding: 80px 0;
          background-color: #ffffff;
        }
        .ptr-founder__wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .ptr-founder__wrap {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        .ptr-founder__copy {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .ptr-founder__title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: 32px;
          font-weight: 700;
          color: #111827;
        }
        .ptr-founder__copy p {
          font-size: 15px;
          line-height: 1.7;
          color: #4a5568;
        }

        .ptr-founder__collage {
          position: relative;
          height: 480px;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }
        .ptr-founder__photo {
          position: absolute;
          overflow: hidden;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          aspect-ratio: 4/5;
        }
        .ptr-founder__photo img, .ptr-founder__photo div {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ptr-founder__photo--a {
          width: 52%;
          top: 0;
          left: 0;
          z-index: 10;
        }
        .ptr-founder__photo--b {
          width: 52%;
          bottom: 0;
          right: 0;
          z-index: 20;
        }
        .ptr-founder__block {
          position: absolute;
          border-radius: 12px;
        }
        .ptr-founder__block--navy {
          width: 30%;
          height: 25%;
          background-color: #111827;
          top: 15%;
          right: 15%;
          z-index: 5;
        }
        .ptr-founder__block--gold {
          width: 25%;
          height: 20%;
          background-color: var(--accent);
          bottom: 12%;
          left: 15%;
          z-index: 5;
        }
        .ptr-founder__block--line {
          width: 45%;
          height: 45%;
          border: 2.5px solid var(--accent);
          top: 8%;
          left: 20%;
          z-index: 1;
        }

        /* ptr-insp */
        .ptr-insp {
          padding: 80px 0;
          background-color: #f8fafc;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
        }
        .ptr-insp__wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 80px;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .ptr-insp__wrap {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        .ptr-insp__media {
          position: relative;
          width: 100%;
          max-width: 360px;
          margin: 0 auto;
          aspect-ratio: 4/5;
          border-radius: 16px;
        }
        .ptr-insp__media img, .ptr-insp__media div {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 16px;
          box-shadow: 0 12px 36px rgba(0,0,0,0.1);
          z-index: 5;
          position: relative;
        }
        .ptr-insp__frame {
          position: absolute;
          top: 18px;
          left: 18px;
          right: -18px;
          bottom: -18px;
          border: 2px solid var(--accent);
          border-radius: 16px;
          z-index: 1;
        }
        .ptr-insp__copy {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .ptr-insp__kicker {
          font-size: 11px;
          text-transform: uppercase;
          font-weight: 700;
          color: var(--accent);
          letter-spacing: 0.22em;
        }
        .ptr-insp__title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: 32px;
          font-weight: 700;
          color: #111827;
          margin-top: -8px;
        }
        .ptr-insp__copy p {
          font-size: 15px;
          line-height: 1.7;
          color: #4a5568;
        }
      ` }} />

      {/* 1. PAGE HERO (With Generated Background & Ambient Glows) */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-center pt-28 sm:pt-32 pb-16 px-6 overflow-hidden bg-[#0B1E36] text-white border-b border-white/15">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/leadership-hero-bg.png"
            alt="Leadership"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/75 to-[#0B1E36]/40" />
        </div>

        {/* Blue Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/25 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12]">
                Our <span className="italic font-normal text-white">Leadership</span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>Who We Are</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about-us/client-spread"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>Client Spread</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                We are a founder-led team built on decades of experience, enduring client relationships, and <span className="font-semibold text-white">strong professional values.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'About Us', href: '/about-us' }, { label: 'Partners & Leadership' }]} />

      {/* 1b. PARTNERS / FOUNDING STORY (Content Sanitized) */}
      <section className="ptr-founder">
        <div className="ptr-founder__wrap">
          <div className="ptr-founder__copy">
            <h2 className="ptr-founder__title">Managing Partner</h2>
            <p>
              CA Rahul B. Kavale is the founder and managing partner of the firm, bringing extensive experience in auditing, taxation, financial consulting, and regulatory compliance. His strategic approach and commitment to professional excellence have helped businesses across various industries strengthen governance, improve financial efficiency, and remain compliant with evolving regulations.
            </p>
            <p>
              <span className="italic text-[#2A55F6] font-semibold">Rahul B. Kavale &amp; Co.</span> is a professionally managed chartered accountancy firm committed to delivering trusted financial, taxation, audit, and business advisory services. We partner with businesses, entrepreneurs, startups, professionals, and individuals to help them navigate financial regulations, ensure compliance, and achieve sustainable growth.
            </p>
            <p>
              With a strong foundation built on integrity, technical excellence, and client-centric service, we provide practical solutions tailored to the evolving needs of modern businesses. Our approach combines deep professional expertise with technology-driven processes, enabling us to deliver timely, accurate, and value-driven services.
            </p>
          </div>

          <div className="ptr-founder__collage" aria-label="Our Managing Partner">
            <figure className="ptr-founder__photo ptr-founder__photo--a">
              <SafeImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60" alt="CA. Rahul B. Kavale" />
            </figure>
            <span className="ptr-founder__block ptr-founder__block--navy" aria-hidden="true"></span>
            <span className="ptr-founder__block ptr-founder__block--gold" aria-hidden="true"></span>
            <figure className="ptr-founder__photo ptr-founder__photo--b">
              <SafeImage src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=60" alt="CA. Deepak Dukare" />
            </figure>
            <span className="ptr-founder__block ptr-founder__block--line" aria-hidden="true"></span>
          </div>
        </div>
      </section>

      {/* 2. ROSTER - Our Partners */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#111827] leading-tight tracking-tight">
                Partner &amp; <br />
                <span className="italic font-serif font-medium text-[#2251ff]">Director Profiles.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-lg">
                Guiding enterprises through statutory assurance, technical tax defense, and strategic financial advisory.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...partners, directors[0]].map((member) => (
              <article 
                key={member.name} 
                className="group bg-white border border-slate-200/80 rounded-none overflow-hidden flex flex-col justify-between text-left shadow-sm hover:shadow-xl hover:border-[#2251ff] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-full">
                  {/* Rectangular Profile Photo */}
                  <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-slate-100 group-hover:scale-102 transition-transform duration-500">
                    <SafeImage 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover object-top" 
                    />
                  </div>

                  {/* Text content details */}
                  <div className="p-6 space-y-3 w-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <h3 className="font-serif font-bold text-xl text-slate-900 leading-tight group-hover:text-[#2251ff] transition-colors">
                          {member.name}
                        </h3>
                        <p className="text-[#2251ff] text-xs md:text-sm font-bold tracking-tight">
                          {member.role}
                        </p>
                      </div>

                      {/* Far-Right Corner Standalone LinkedIn Icon */}
                      <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-[#2251ff] hover:text-[#1a3fd4] transition-all duration-300 hover:scale-110 shrink-0 p-1"
                        aria-label={`LinkedIn profile of ${member.name}`}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </a>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-slate-100" />

                    {/* Description details */}
                    <div className="space-y-1 text-slate-500 text-xs leading-relaxed">
                      <p><strong className="text-slate-700">Practice:</strong> {member.practice}</p>
                      <p className="text-slate-400 font-semibold">{member.quals}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
