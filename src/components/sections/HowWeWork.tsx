'use client';

import React from 'react';
import { MessageSquare, FileCheck2, UserCheck, ShieldCheck, CalendarCheck, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    num: '1',
    title: 'Free Initial Consultation',
    desc: 'We analyze your tax filings, compliance status, and corporate setup to identify key optimization avenues.',
    icon: MessageSquare,
  },
  {
    num: '2',
    title: 'Fixed-Fee Proposal',
    desc: 'Receive a clear, itemized proposal detailing statutory deliverables & fixed advisory fees with zero hidden costs.',
    icon: FileCheck2,
  },
  {
    num: '3',
    title: 'Onboarding & Dedicated CA',
    desc: 'Assigned a qualified chartered accountant, secure document sharing vault, and custom compliance calendar.',
    icon: UserCheck,
  },
  {
    num: '4',
    title: 'Ongoing Execution & Reviews',
    desc: '100% accurate statutory returns, notice defense, and quarterly strategic reviews to safeguard enterprise value.',
    icon: ShieldCheck,
  },
  {
    num: '5',
    title: 'Book Free 15-Min Call',
    desc: 'Schedule a direct 15-minute advisory call with our senior CAs to resolve your tax & compliance queries.',
    icon: CalendarCheck,
    isCta: true
  }
];

export default function HowWeWork() {
  const handleConsult = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  return (
    <section id="how-we-work" className="py-12 md:py-20 bg-white relative overflow-hidden border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 tracking-tight">
            How We Work with Clients
          </h2>
          <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
            Five simple, stress-free steps from initial enquiry to complete corporate compliance peace of mind.
          </p>
        </div>

        {/* Constellation Network Graph of 5 Connected Rectangle Cards (Exact Hand Drawing Topology) */}
        <div className="relative">
          
          {/* Desktop SVG Curved Connecting Lines (1->2, 2->3, 3->4, 4->5) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
            <svg className="w-full h-full overflow-visible" fill="none">
              {/* Curve 1 (Top Left Rectangle) to Card 2 (Top Right Rectangle) */}
              <path d="M 270 110 Q 500 50, 730 110" stroke="#2251ff" strokeWidth="3.5" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
              {/* Curve 2 (Top Right Rectangle) to Card 3 (Middle Right Rectangle) */}
              <path d="M 730 110 Q 840 220, 730 330" stroke="#2251ff" strokeWidth="3.5" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
              {/* Curve 3 (Middle Right Rectangle) to Card 4 (Middle Left Rectangle) */}
              <path d="M 730 330 Q 500 390, 270 330" stroke="#2251ff" strokeWidth="3.5" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
              {/* Curve 4 (Middle Left Rectangle) to Card 5 (Bottom Center/Right Rectangle) */}
              <path d="M 270 330 Q 400 460, 600 550" stroke="#2251ff" strokeWidth="3.5" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
            </svg>
          </div>

          {/* Desktop Constellation Grid */}
          <div className="hidden md:block relative z-10 space-y-12 min-h-[660px]">
            
            {/* ROW 1: Card 1 (Left) & Card 2 (Right) */}
            <div className="flex items-center justify-between">
              {/* Card 1 */}
              <div className="w-1/2 flex justify-start pl-6">
                <RectangleCard step={STEPS[0]} onConsult={handleConsult} />
              </div>
              {/* Card 2 */}
              <div className="w-1/2 flex justify-end pr-6">
                <RectangleCard step={STEPS[1]} onConsult={handleConsult} />
              </div>
            </div>

            {/* ROW 2: Card 4 (Left) & Card 3 (Right) */}
            <div className="flex items-center justify-between">
              {/* Card 4 */}
              <div className="w-1/2 flex justify-start pl-6">
                <RectangleCard step={STEPS[3]} onConsult={handleConsult} />
              </div>
              {/* Card 3 */}
              <div className="w-1/2 flex justify-end pr-6">
                <RectangleCard step={STEPS[2]} onConsult={handleConsult} />
              </div>
            </div>

            {/* ROW 3: Card 5 (Bottom Center/Right) */}
            <div className="flex items-center justify-center pl-32">
              <RectangleCard step={STEPS[4]} onConsult={handleConsult} />
            </div>

          </div>

          {/* Mobile Linear Vertical Stack (< md) */}
          <div className="block md:hidden space-y-6 relative z-10">
            {STEPS.map((step, idx) => (
              <div key={idx} className="flex justify-center px-4">
                <RectangleCard step={step} onConsult={handleConsult} />
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

/* Helper Component for Uniform Executive Dark Rectangle Cards (Matching exact screenshot design) */
function RectangleCard({ step, onConsult }: { step: typeof STEPS[0]; onConsult: () => void }) {
  const isCta = step.isCta;

  return (
    <div
      onClick={isCta ? onConsult : undefined}
      className={`w-full max-w-[290px] sm:max-w-[320px] rounded-2xl p-6 sm:p-7 shadow-2xl relative overflow-hidden transition-all duration-300 group border-2 border-[#2251ff] ${
        isCta
          ? 'bg-gradient-to-br from-[#2251ff] via-[#1a3fd4] to-[#0B1E36] text-white cursor-pointer hover:scale-105 ring-4 ring-blue-500/20'
          : 'bg-gradient-to-r from-[#0B1E36] via-[#112846] to-[#0B1E36] text-white hover:border-blue-400 hover:scale-105'
      }`}
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-[#2251ff]/20 rounded-full blur-xl pointer-events-none" />

      {/* Header inside card */}
      <div className="flex items-center justify-between mb-3 relative z-10">
        <span className="w-8 h-8 rounded-full bg-[#2251ff] text-white font-serif font-black text-xs flex items-center justify-center border border-white/40 shadow-sm">
          {step.num}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold font-serif leading-snug mb-2 text-white group-hover:text-blue-300 transition-colors relative z-10">
        {step.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-blue-200 leading-relaxed relative z-10">
        {step.desc}
      </p>

      {isCta && (
        <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-end text-xs font-bold text-white relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-white text-[#2251ff] px-3 py-1.5 rounded-full group-hover:bg-blue-300 group-hover:text-[#0B1E36] transition-all shadow-sm">
            Book Call <ArrowRight size={13} />
          </span>
        </div>
      )}
    </div>
  );
}
