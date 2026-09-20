'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, PhoneCall } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

interface FaqItem {
  q: string;
  a: string;
  category: string;
}

const FAQS: FaqItem[] = [
  {
    q: 'How do you charge — hourly or fixed fee?',
    a: 'We operate primarily on a transparent fixed-fee model. Following our initial diagnostic consultation, we provide an itemized proposal detailing statutory deliverables, timelines, and annual retainer or project fees. There are zero hidden hourly surcharges.',
    category: 'Billing & Pricing'
  },
  {
    q: 'What documents are required for GST registration?',
    a: 'For a Private Ltd / LLP / Firm, you require: PAN card of entity & directors, Aadhaar card, Certificate of Incorporation / Partnership Deed, Bank statement / Cancelled cheque, Registered office ownership document or Rent agreement with Electricity Bill & NOC.',
    category: 'GST & Incorporation'
  },
  {
    q: 'Can you represent us if we receive an Income Tax or GST notice?',
    a: 'Yes. Our senior partners specialize in departmental litigation and tribunal representation. We handle notices u/s 142(1), 143(2), 148, 271(1)(c), and GST DRC-01 notices before Assessing Officers, CIT(A), ITAT, and GSTAT tribunals.',
    category: 'Tax Notice Defense'
  },
  {
    q: 'Do you serve clients outside Pune or remotely across India & abroad?',
    a: 'Absolutely. Over 40% of our clients operate across Mumbai, Delhi-NCR, Bengaluru, Hyderabad, and international locations (USA, UAE, UK, Singapore). All document sharing, audit reconciliations, and advisory calls are executed seamlessly via our secure digital portal.',
    category: 'Remote Servicing'
  },
  {
    q: 'How does the onboarding process work for new corporate clients?',
    a: 'Onboarding is simple: 1) Free 15-minute diagnostic call, 2) Proposal sign-off & Non-Disclosure Agreement (NDA), 3) Assignment of dedicated chartered accountant partner, 4) Digital ledger integration and compliance calendar setup within 48 hours.',
    category: 'Client Onboarding'
  }
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleConsult = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  return (
    <section id="faqs" className="py-20 md:py-28 bg-white relative border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold uppercase tracking-wider text-[#2251ff]">
            <HelpCircle size={14} /> Clear Answers
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
            Everything you need to know about our practice, advisory pricing, notice representation, and onboarding.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200/90 rounded-none overflow-hidden transition-all duration-300 shadow-xs hover:border-[#2251ff]"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#2251ff] bg-blue-50 px-2.5 py-1 rounded-none hidden sm:inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 font-serif leading-snug">
                      {item.q}
                    </h3>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-[#2251ff] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-4 bg-white">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unanswered Question CTA */}
        <div className="mt-12 p-6 rounded-none bg-blue-50/70 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold font-serif text-slate-900">
              Have a specific tax or compliance question?
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              Speak directly with a senior partner during a free 15-minute consultation.
            </p>
          </div>
          <button
            onClick={handleConsult}
            className="px-5 py-2.5 rounded-none bg-[#2251ff] hover:bg-[#0f2d59] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0 flex items-center gap-2"
          >
            <PhoneCall size={14} /> Ask an Advisor
          </button>
        </div>

      </div>
    </section>
  );
}
