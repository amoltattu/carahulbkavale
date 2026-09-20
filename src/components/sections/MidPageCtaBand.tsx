'use client';

import React from 'react';
import { MessageSquare, PhoneCall, ShieldCheck, ArrowRight } from 'lucide-react';

export default function MidPageCtaBand() {
  const handleConsult = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20request%20a%20Free%2015-Minute%20Compliance%20Health%20Check.', '_blank');
  };

  return (
    <section className="py-12 bg-gradient-to-r from-[#2251ff] to-[#0f2d59] text-white relative overflow-hidden shadow-lg border-y border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          
          {/* Text Content */}
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-xs font-semibold tracking-wide text-blue-200 border border-white/20">
              <ShieldCheck size={14} className="text-blue-300" /> Zero-Obligation Consultation
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white leading-tight">
              Not sure what your business needs?
            </h3>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Schedule a consultation with our experienced Chartered Accountants to review your tax, audit, and corporate compliance status.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
            <button
              onClick={handleWhatsApp}
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-all cursor-pointer shadow-md flex items-center justify-center gap-2.5 hover:shadow-lg active:scale-[0.98]"
            >
              <MessageSquare size={18} /> Chat on WhatsApp
            </button>
            <button
              onClick={handleConsult}
              className="px-6 py-3.5 rounded-xl bg-white text-[#0B1E36] hover:bg-slate-100 font-semibold text-sm transition-all cursor-pointer shadow-md flex items-center justify-center gap-2.5 hover:shadow-lg active:scale-[0.98]"
            >
              <PhoneCall size={18} className="text-[#2251ff]" /> Book a Consultation
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
