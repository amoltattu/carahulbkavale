'use client';

import React from 'react';
import { 
  Factory, Rocket, Warehouse, HeartPulse, 
  Landmark, UtensilsCrossed, GraduationCap
} from 'lucide-react';

const SECTORS_MARQUEE = [
  { name: 'Healthcare & Pharmaceuticals', count: '290+ Providers', icon: HeartPulse },
  { name: 'NGOs, Charitable & Educational Trusts', count: '210+ Institutes', icon: Landmark },
  { name: 'Real Estate & RERA Construction', count: '320+ Developers', icon: Warehouse },
  { name: 'Hospitality & Food Services', count: '180+ Chains', icon: UtensilsCrossed },
  { name: 'Manufacturing & Engineering', count: '650+ Entities', icon: Factory },
  { name: 'Startups & Emerging Ventures', count: '250+ Startups', icon: Rocket },
  { name: 'Education & Universities', count: '70+ Institutions', icon: GraduationCap },
];

export default function IndustriesSection() {
  const doubledMarquee = [...SECTORS_MARQUEE, ...SECTORS_MARQUEE];

  return (
    <section id="industries" className="py-14 md:py-20 bg-white relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Exact Layout matching Reference Image: 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* LEFT COLUMN (4 Cols): 2-Line Heading with Solid Underline */}
          <div className="lg:col-span-4 shrink-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-slate-900 tracking-tight leading-[1.1]">
              Industries &amp;<br />
              <span className="relative inline-block text-[#2251ff] pb-2 pt-1">
                Client Footprint
                <span className="absolute left-0 bottom-0 w-full h-1.5 bg-[#2251ff] rounded-full" />
              </span>
            </h2>
          </div>

          {/* RIGHT COLUMN (8 Cols): Subtitle on Top + Floating Marquee Pills */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Subtitle Paragraph */}
            <p className="text-slate-900 text-xs sm:text-sm md:text-base font-bold leading-snug">
              Providing statutory audit, tax litigation defense, and regulatory compliance advisory across diverse industry sectors.
            </p>

            {/* Continuous Slow-Scrolling Marquee without outer rectangle box */}
            <div className="relative w-full overflow-hidden py-2">
              {/* Fade Edges */}
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

              <div className="flex gap-4 w-max animate-marquee hover:[animation-play-state:paused]">
                {doubledMarquee.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3.5 px-5 py-3 bg-white border border-slate-200/90 rounded-full shadow-sm hover:border-[#2251ff] hover:shadow-md transition-all shrink-0 cursor-default"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2251ff] flex items-center justify-center shrink-0">
                        <Icon size={15} />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-900 leading-tight">
                          {item.name}
                        </span>
                        <span className="block text-[10px] font-bold text-[#2251ff] mt-0.5">
                          {item.count}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </section>
  );
}
