'use client';

import React, { useState } from 'react';
import { Scale, ShieldAlert, Award, FileText, Cpu, CheckCircle2, ChevronRight } from 'lucide-react';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(0);

  const services = [
    {
      title: 'Audit & Assurance',
      desc: 'Providing rigorous independent review of financial statements to ensure high-fidelity compliance and reassure stakeholders, investors, and lenders.',
      icon: Scale,
      subServices: [
        { name: 'Statutory Audit', desc: 'Mandatory inspections matching standard Indian accounting standards.' },
        { name: 'Internal Audit', desc: 'Evaluating corporate risk, operational efficiency, and control workflows.' },
        { name: 'Risk Assessment', desc: 'Detecting security, operational, and fiscal vulnerability points.' },
        { name: 'Compliance Audit', desc: 'Validating corporate activities against regulatory frameworks.' },
        { name: 'Due Diligence', desc: 'Comprehensive financial health checking for M&A and partnerships.' }
      ]
    },
    {
      title: 'Tax Advisory',
      desc: 'Navigating direct and indirect taxation policies to optimize your tax liabilities and assure absolute compliance with central and state laws.',
      icon: Award,
      subServices: [
        { name: 'Direct Tax planning', desc: 'Corporate tax planning, income tax returns, and wealth schemes.' },
        { name: 'GST filings & compliance', desc: 'Input tax matching, GST refunds, audit filing, and invoices.' },
        { name: 'International Taxation', desc: 'Transfer pricing audits, cross-border withholding tax schemes.' },
        { name: 'Tax Litigation Support', desc: 'Representation before appellate tribunals and tax authorities.' },
        { name: 'Expatriate Taxation', desc: 'Specialized compliance for international staff and NRIs.' }
      ]
    },
    {
      title: 'Business Advisory',
      desc: 'Strategic financial blueprints and virtual CFO services to fuel your corporate roadmap, restructure corporate entities, and scale operations.',
      icon: ShieldAlert,
      subServices: [
        { name: 'Startup Advisory', desc: 'Capital modeling, founder cap tables, and seed-compliance.' },
        { name: 'Financial Planning', desc: 'Working capital calculations, budget control, and cash flows.' },
        { name: 'CFO Services', desc: 'Part-time expert CFO oversight for corporate boardrooms.' },
        { name: 'Fund Raising guidance', desc: 'Drafting Pitch books, bank valuations, and credit modeling.' },
        { name: 'Business Structuring', desc: 'Mergers, acquisitions, joint venture terms, and asset sales.' }
      ]
    },
    {
      title: 'Corporate Compliance',
      desc: 'Managing corporate filings, secretarial mandates, and regulatory registrations so you focus on operational scaling without administrative delays.',
      icon: FileText,
      subServices: [
        { name: 'ROC Compliance', desc: 'Annual MCA filing, director updates, and shareholder resolutions.' },
        { name: 'Secretarial Services', desc: 'Maintaining minutes, statutory books, and company logs.' },
        { name: 'FEMA Compliances', desc: 'Offshore investments reporting, inward and outward remittances.' },
        { name: 'Company Registration', desc: 'Incorporating Private Limited, OPC, and Section 8 enterprises.' },
        { name: 'LLP Registration', desc: 'Setting up Limited Liability Partnerships with custom partnership deeds.' }
      ]
    },
    {
      title: 'Digital Transformation',
      desc: 'Upgrading manual legacy recordkeeping into modern automated digital ledger platforms, implementing ERP, and applying smart tools.',
      icon: Cpu,
      subServices: [
        { name: 'Accounting Automation', desc: 'Cloud bookkeeping migration and real-time ledger sync.' },
        { name: 'AI Automation', desc: 'AI OCR invoice scanning and receipt reconciliation tools.' },
        { name: 'ERP Consulting', desc: 'Configuring SAP, Tally Prime, and Zoho Books setups.' },
        { name: 'Business Process Automation', desc: 'Automating vendor payments and payroll management systems.' }
      ]
    }
  ];

  const handleBooking = (categoryName: string) => {
    window.dispatchEvent(new Event('open-consultation'));
    // We can pass selection via custom state, but since this triggers the modal
    // we can easily let the user select or prefill.
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">
              Our Professional Services
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-3">
              We provide enterprise-grade financial, tax, and compliance services tailored to fuel corporate growth and secure business operations.
            </p>
          </div>
          <button
            onClick={() => handleBooking(services[activeTab].title)}
            className="bg-primary hover:bg-primary-light text-white text-sm uppercase font-bold tracking-widest px-6 py-3.5 rounded-lg border border-slate-700 whitespace-nowrap self-start md:self-auto cursor-pointer"
          >
            Request Advisory Profile
          </button>
        </div>

        {/* Services Multi-Tab Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tabs Navigation (Left) */}
          <div className="lg:col-span-4 space-y-3">
            {services.map((svc, index) => {
              const Icon = svc.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left p-5 rounded-none border transition-all flex items-center gap-4 group cursor-pointer ${
                    activeTab === index
                      ? 'bg-[#0B1E36] text-white border-[#2251ff] shadow-md'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-[#2251ff]'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                    activeTab === index
                      ? 'bg-accent text-primary-dark'
                      : 'bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white'
                  }`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-grow">
                    <span className="block font-bold text-sm md:text-base">{svc.title}</span>
                    <span className={`block text-sm mt-0.5 ${
                      activeTab === index ? 'text-accent-light' : 'text-slate-400'
                    }`}>
                      {svc.subServices.length} Core Services
                    </span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${
                    activeTab === index ? 'text-accent translate-x-1' : 'text-slate-400'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel View (Right) */}
          <div className="lg:col-span-8 bg-[#f8fafc] border border-slate-300 rounded-none p-6 md:p-8 shadow-sm">
            <div className="mb-6">
              <span className="text-sm uppercase font-bold tracking-widest text-[#2251ff]">Capability Stream</span>
              <h3 className="text-xl md:text-2xl font-bold font-serif text-slate-900 mt-1">
                {services[activeTab].title}
              </h3>
              <p className="text-slate-600 text-sm md:text-sm mt-2 leading-relaxed font-light">
                {services[activeTab].desc}
              </p>
            </div>

            {/* Sub-services detail list */}
            <div className="space-y-4 mb-8">
              {services[activeTab].subServices.map((sub, idx) => (
                <div key={idx} className="bg-white border border-slate-300 p-4 rounded-none flex items-start gap-3.5 shadow-2xs hover:shadow transition-shadow">
                  <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-500 text-[#2251ff] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={12} className="stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-bold font-serif text-slate-900 text-sm md:text-base">{sub.name}</h4>
                    <p className="text-slate-500 text-xs md:text-sm mt-1 leading-relaxed font-light">{sub.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA for Active Service */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-white border border-slate-200 rounded-xl">
              <div>
                <span className="block text-sm font-bold text-primary">Need professional {services[activeTab].title} consulting?</span>
                <span className="block text-sm text-slate-500 mt-0.5">Book a call to review compliance roadmap schedules.</span>
              </div>
              <button
                onClick={() => handleBooking(services[activeTab].title)}
                className="w-full sm:w-auto bg-accent hover:bg-accent-dark text-white font-bold text-sm uppercase px-5 py-3 rounded-lg flex items-center justify-center gap-1 cursor-pointer"
              >
                Schedule Consultation <ChevronRight size={14} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
