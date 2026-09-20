'use client';

import React from 'react';
import { Globe2, ArrowRight } from 'lucide-react';

export default function NriSpotlightBand() {
  const handleConsult = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  return (
    <section id="nri-desk" className="py-12 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
