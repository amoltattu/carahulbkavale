'use client';

import React, { useState } from 'react';
import { Rocket, Building, Globe, HeartHandshake, CheckCircle2, ArrowRight, ShieldCheck, Globe2 } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

interface Persona {
  id: string;
  name: string;
  subtitle: string;
  icon: any;
  overview: string;
  deliverables: string[];
  packageTitle: string;
}

const PERSONAS: Persona[] = [
  {
    id: 'startups',
    name: 'Startups & Scaleups',
    subtitle: 'From Incorporation to Series-A Capital',
    icon: Rocket,
    overview: 'Complete regulatory framework for tech startups, SaaS companies, and venture-backed entities seeking clean capitalization and compliance.',
    deliverables: [
      'Pvt Ltd / LLP Company Incorporation & Secretarial Setups',
      'Series-A / Seed Investment Valuations & Cap Table Audit',
      'FEMA FDI Filings & RBI Authorized Dealer Compliance',
      'ESOP Scheme Drafting & Tax Advisory for Founders'
    ],
    packageTitle: 'Startup Growth Package'
  },
  {
    id: 'smes',
    name: 'SMEs & Mid-Market Enterprises',
    subtitle: 'Statutory Assurance & Tax Optimization',
    icon: Building,
    overview: 'Tailored statutory auditing, GSTR-2B reconciliation, and corporate direct tax defense for established commercial enterprises.',
    deliverables: [
      'Comprehensive Statutory Audit & Financial Reporting',
      'Automated Input Tax Credit (ITC) Recovery & GST Audits',
      'Proactive Representation before Assessing Officers & CIT(A)',
      'Working Capital Line Financing & Bank Audit Certificates'
    ],
    packageTitle: 'Enterprise Audit & Tax Package'
  },
  {
    id: 'nri',
    name: 'NRIs & Overseas Business Owners',
    subtitle: 'FEMA, DTAA & Property Sale Taxation',
    icon: Globe,
    overview: 'Specialized cross-border tax advisory for Non-Resident Indians managing Indian assets, rental income, capital gains, or foreign remittances.',
    deliverables: [
      'DTAA Double Taxation Avoidance Tax Credit Filings',
      'NRE / NRO Property Sale Lower TDS Certificates (Form 13)',
      'FEMA Foreign Remittance Approvals & Form 15CB Certification',
      'Indian Income Tax Return Filing for NRI Assets'
    ],
    packageTitle: 'NRI Cross-Border Tax Package'
  },
  {
    id: 'trusts',
    name: 'Trusts, NGOs & Institutions',
    subtitle: '12A, 80G & FCRA Regulatory Audits',
    icon: HeartHandshake,
    overview: 'Specialized statutory compliance, Form 10B/10BB audit certifications, and FCRA regulatory management for charitable and educational trusts.',
    deliverables: [
      'Provisional & Permanent 12A & 80G Tax Exemption Renewals',
      'Form 10B / 10BB Audit Certification & Portal Filing',
      'FCRA Foreign Contribution Audit & Ministry Returns',
      'CSR Project Expenditure Audits & Governance Reviews'
    ],
    packageTitle: 'NGO & Institutional Trust Package'
  }
];

export default function WhoWeHelp() {
  const [activeTab, setActiveTab] = useState<string>('startups');

  const activePersona = PERSONAS.find(p => p.id === activeTab) || PERSONAS[0];

  const handleConsult = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  return (
    <section id="who-we-help" className="py-20 md:py-28 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold uppercase tracking-wider text-[#2251ff]">
            <ShieldCheck size={14} /> Tailored Practice Solutions
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 mt-3 tracking-tight">
            Who We Help
          </h2>
          <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
            Select your organization profile to explore custom advisory packages designed for your legal structure and growth stage.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="flex justify-start md:justify-center border-b border-slate-200 gap-2 mb-10 overflow-x-auto pb-3 no-scrollbar">
          {PERSONAS.map((p) => {
            const Icon = p.icon;
            const isActive = activeTab === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActiveTab(p.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#2251ff] text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon size={16} />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Persona Box */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-10 shadow-lg mb-16 relative overflow-hidden border-t-4 border-t-[#2251ff]">
          <ShineBorder duration={20} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs uppercase font-bold tracking-wider text-[#2251ff] bg-blue-50 px-3 py-1 rounded-full">
                {activePersona.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 leading-snug">
                {activePersona.name}
              </h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                {activePersona.overview}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  Included Advisory Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activePersona.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 size={16} className="text-[#2251ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200/80 p-6 rounded-2xl space-y-4 text-center">
              <span className="text-xs uppercase font-bold tracking-wider text-slate-400 block">
                Recommended Solution
              </span>
              <h4 className="text-xl font-bold text-slate-900 font-serif">
                {activePersona.packageTitle}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Schedule a consultation to receive a custom proposal tailored to your entity size and filing scope.
              </p>
              <button
                onClick={handleConsult}
                className="w-full py-3 px-6 rounded-xl bg-[#2251ff] hover:bg-[#0f2d59] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                Request Custom Proposal <ArrowRight size={14} />
              </button>
            </div>

          </div>
        </div>

        {/* Dedicated Dark NRI Spotlight Band */}
        <div className="bg-gradient-to-r from-[#0B1E36] via-[#112846] to-[#0B1E36] text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-blue-900/60 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2251ff]/10 rounded-full filter blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs font-bold uppercase tracking-wider text-blue-300">
                <Globe2 size={14} className="text-blue-300" /> NRI &amp; International Desk
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold font-serif text-white leading-tight">
                Filing Taxes from Abroad? We Handle It End-to-End.
              </h3>
              <p className="text-sm sm:text-base text-blue-200 max-w-2xl leading-relaxed">
                Specialized cross-border taxation for NRIs in USA, UAE, UK, Singapore &amp; Canada. From lower TDS certificates on Indian property sales to DTAA tax credit filings and FEMA repatriation approvals.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <button
                onClick={handleConsult}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#2251ff] hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg hover:scale-105 flex items-center justify-center gap-2"
              >
                Consult NRI Specialist <ArrowRight size={16} />
              </button>
              <span className="text-[11px] text-blue-300 font-medium mt-2">
                100% Remote Virtual Advisory Available
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
