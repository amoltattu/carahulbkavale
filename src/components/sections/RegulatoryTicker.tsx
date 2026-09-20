'use client';

import React, { useState } from 'react';
import { Bell, ChevronRight, X, Sparkles } from 'lucide-react';

const NOTIFICATIONS = [
  'CBDT Circular: Extended due date for filing Form 10B/10BB audit reports for trusts.',
  'GSTN Update: Sequential filing of GSTR-1 & GSTR-3B enforced for all taxpayers.',
  'MCA Advisory: Mandatory DIR-3 KYC annual update filing portal now open.',
  'Income Tax: Advance tax 2nd installment due date approaching for FY 2026-27.',
  'Customs Alert: New IGST refund validation rules for SEZ & Tech exporters implemented.'
];

export default function RegulatoryTicker() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleSubscribe = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  return (
    <div className="bg-[#0B1E36] text-white text-xs py-2.5 px-4 border-b border-blue-900/60 relative z-30 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2251ff] text-white font-bold text-[10px] uppercase tracking-wider animate-pulse">
            <Bell size={10} /> Regulatory Alert
          </span>
          <span className="hidden sm:inline-block text-slate-400 font-mono text-[11px]">|</span>
        </div>

        {/* Marquee Ticker */}
        <div className="overflow-hidden relative flex-grow mx-2">
          <div className="flex whitespace-nowrap animate-ticker hover:[animation-play-state:paused] gap-12">
            {NOTIFICATIONS.map((item, idx) => (
              <div key={idx} className="inline-flex items-center gap-2 text-slate-200 hover:text-white font-medium cursor-default">
                <Sparkles size={12} className="text-[#2251ff]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button & Close */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleSubscribe}
            className="hidden md:inline-flex items-center gap-1 text-[11px] font-bold text-blue-300 hover:text-white transition-colors cursor-pointer"
          >
            Get WhatsApp Alerts <ChevronRight size={12} />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Dismiss alert"
          >
            <X size={14} />
          </button>
        </div>

      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          display: flex;
          width: max-content;
          animation: ticker 28s linear infinite;
        }
      `}</style>
    </div>
  );
}
