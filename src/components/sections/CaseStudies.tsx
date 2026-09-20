'use client';

import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';

interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  tagline: string;
  bigMetric: string;
  metricLabel: string;
  problem: string;
  solution: string;
  additionalMetrics: { label: string; value: string }[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'itc-recovery',
    client: 'Nouveau Chemical Manufacturing Ltd.',
    industry: 'Manufacturing',
    tagline: 'GSTR-2B Reconciliation & ITC Recovery',
    bigMetric: '₹1.2 Cr',
    metricLabel: 'Blocked Credit Recovered',
    problem: 'The client faced severe cash flow strain from ₹1.4 Cr in un-reconciled GSTR-2A/2B mismatches due to non-compliant vendor filings.',
    solution: 'Engineered an automated monthly GSTR reconciliation engine, issued formal vendor notices, and led 100% successful ITC claims during statutory audit.',
    additionalMetrics: [
      { label: 'Process Speed', value: '45% Faster' },
      { label: 'Audit Result', value: 'Clean Pass' }
    ]
  },
  {
    id: 'fema-fdi',
    client: 'HoloNet Systems (SaaS Startup)',
    industry: 'Information Technology',
    tagline: 'FEMA Compliance & Series-A Valuation',
    bigMetric: '$5.0M',
    metricLabel: 'FDI Inflow Onboarded',
    problem: 'Cross-border investment from a US venture fund required FC-GPR filing within strict 30-day deadlines alongside discounted cash flow valuation certificates.',
    solution: 'Drafted international valuation schemes, executed RBI Authorized Dealer Bank filings, and completed FDI capitalisation in 18 days with zero penalties.',
    additionalMetrics: [
      { label: 'Filing Speed', value: '18 Days' },
      { label: 'FEMA Penalties', value: 'Zero' }
    ]
  },
  {
    id: 'healthcare-audit',
    client: 'LifeCare Diagnostics & Hospitals Group',
    industry: 'Healthcare & Retail',
    tagline: 'Internal Controls & Asset Depreciation',
    bigMetric: '15%',
    metricLabel: 'Inventory Leakage Plugged',
    problem: 'A multi-center diagnostics chain experienced severe revenue leakage, inventory audit discrepancies, and improper medical asset depreciation logs.',
    solution: 'Overhauled internal audit checklists, implemented asset register tagging across 12 centers, and synchronized cloud inventory ledgers.',
    additionalMetrics: [
      { label: 'Audit Duration', value: '3 Weeks' },
      { label: 'Discrepancies', value: 'Resolved' }
    ]
  },
  {
    id: 'tax-appeal',
    client: 'Apex Infrastructure & EPC Ltd.',
    industry: 'Real Estate & Infra',
    tagline: 'CIT(A) High-Value Tax Appeal Representation',
    bigMetric: '100%',
    metricLabel: 'Penalty Immunity Granted',
    problem: 'The Assessing Officer levied an arbitrary tax demand of ₹2.8 Cr treating genuine sub-contractor payments as unexplained cash credits u/s 68.',
    solution: 'Prepared extensive paperbooks with banking trail evidence, cited key Supreme Court precedents, and secured complete demand deletion before CIT(A).',
    additionalMetrics: [
      { label: 'Tax Savings', value: '₹2.8 Cr' },
      { label: 'Litigation Outcome', value: 'Full Waiver' }
    ]
  }
];

export default function CaseStudies() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = direction === 'left' ? -380 : 380;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#0B1E36] text-white relative overflow-hidden border-t border-slate-800">
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2251ff]/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-400/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs font-bold uppercase tracking-wider text-blue-300">
              <TrendingUp size={14} /> Measured Track Record
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mt-3 tracking-tight">
              Case Studies &amp; Proven Wins
            </h2>
            <p className="text-slate-300 text-base md:text-lg mt-3 max-w-2xl leading-relaxed">
              Real-world advisory engagements where technical rigor delivered quantifiable tax savings, zero-discrepancy audits, and capital protection.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`p-3 rounded-full border transition-all cursor-pointer ${
                canScrollLeft
                  ? 'border-white/20 bg-white/10 text-white hover:bg-[#2251ff] hover:border-[#2251ff]'
                  : 'border-white/5 bg-white/5 text-slate-600 cursor-not-allowed'
              }`}
              aria-label="Previous case study"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`p-3 rounded-full border transition-all cursor-pointer ${
                canScrollRight
                  ? 'border-white/20 bg-white/10 text-white hover:bg-[#2251ff] hover:border-[#2251ff]'
                  : 'border-white/5 bg-white/5 text-slate-600 cursor-not-allowed'
              }`}
              aria-label="Next case study"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Viewport */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          {CASE_STUDIES.map((item) => (
            <div
              key={item.id}
              className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0 snap-start bg-[#112846]/90 border border-slate-700/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#2251ff] transition-all duration-300 shadow-xl group border-t-4 border-t-[#2251ff]"
            >
              <div>
                {/* Header Row: Industry tag + Big Metric */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-400/20">
                      {item.industry}
                    </span>
                    <h4 className="text-xs font-semibold text-slate-400 mt-2">
                      {item.client}
                    </h4>
                  </div>
                  
                  {/* Big Bold Result Metric */}
                  <div className="text-right">
                    <span className="block font-serif text-3xl sm:text-4xl font-black text-[#2251ff] group-hover:scale-105 transition-transform leading-none">
                      {item.bigMetric}
                    </span>
                    <span className="block text-[10px] uppercase font-bold text-slate-300 mt-1 tracking-wider">
                      {item.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Case Title */}
                <h3 className="text-base sm:text-lg font-bold font-serif text-white mt-5 leading-snug group-hover:text-blue-300 transition-colors">
                  {item.tagline}
                </h3>

                {/* Problem vs Solution Grid */}
                <div className="mt-5 space-y-4 text-xs sm:text-sm">
                  <div className="bg-red-500/10 border border-red-500/20 p-3.5 rounded-xl">
                    <span className="block text-[11px] uppercase font-bold text-red-400 mb-1 tracking-wider">
                      Problem Identified
                    </span>
                    <p className="text-slate-300 leading-relaxed text-xs">
                      {item.problem}
                    </p>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-400/20 p-3.5 rounded-xl">
                    <span className="block text-[11px] uppercase font-bold text-blue-300 mb-1 tracking-wider">
                      Advisory Action
                    </span>
                    <p className="text-slate-300 leading-relaxed text-xs">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Metrics Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex gap-4">
                  {item.additionalMetrics.map((m, idx) => (
                    <div key={idx} className="text-left">
                      <span className="block text-xs font-bold text-white">
                        {m.value}
                      </span>
                      <span className="block text-[10px] text-slate-400 font-medium">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-[#2251ff] text-white transition-colors"
                  aria-label="Discuss similar case"
                >
                  <ArrowRight size={14} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
