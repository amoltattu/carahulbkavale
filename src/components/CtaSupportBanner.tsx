'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CtaSupportBannerProps {
  onScheduleClick?: () => void;
  className?: string;
}

export default function CtaSupportBanner({ onScheduleClick, className = '' }: CtaSupportBannerProps) {
  const handleSchedule = (e: React.MouseEvent) => {
    if (onScheduleClick) {
      e.preventDefault();
      onScheduleClick();
    } else {
      window.dispatchEvent(new Event('open-consultation'));
    }
  };

  return (
    <div
      className={`relative overflow-hidden p-6 sm:py-7 sm:px-9 rounded-none border border-[#162744] text-left shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${className}`}
      style={{
        background: 'linear-gradient(90deg, #071932 0%, #0A1E3B 45%, #061427 100%)',
      }}
    >
      {/* Soft atmospheric blue glow on the left */}
      <div 
        className="absolute -left-10 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(30, 85, 175, 0.28) 0%, rgba(10, 30, 59, 0) 70%)',
        }}
      />

      {/* Soft atmospheric blue glow on the right */}
      <div 
        className="absolute -right-10 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(34, 81, 255, 0.18) 0%, rgba(10, 30, 59, 0) 70%)',
        }}
      />

      {/* Content Text */}
      <div className="space-y-1.5 max-w-xl relative z-10">
        <h4 className="text-[14px] sm:text-[15px] font-bold uppercase tracking-wider text-white">
          NEED TAX OR ADVISORY SUPPORT?
        </h4>
        <p className="text-[13px] sm:text-[14px] text-slate-300 font-normal leading-relaxed">
          Schedule a consultation on your ITR filing, GST audit, or corporate compliance with our leadership team.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-4 shrink-0 relative z-10">
        <button
          onClick={handleSchedule}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none bg-white hover:bg-slate-100 text-[#0B1E36] text-[13.5px] sm:text-[14px] font-bold shadow-md transition-all cursor-pointer"
        >
          <span>Schedule Advisory</span>
          <ArrowRight size={15} className="text-[#0B1E36] stroke-[2.2]" />
        </button>

        <a
          href="https://www.google.com/maps/place/Rahul+B+Kavale+%26+Co/@18.5134373,73.8356277,654m/data=!3m1!1e3!4m6!3m5!1s0x3bc2bfc33837253d:0xa6a4490dc1ef018e!8m2!3d18.513816!4d73.8366811!16s%2Fg%2F11vwf468pq?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none bg-[#2251ff] hover:bg-[#1a44db] text-white text-[13.5px] sm:text-[14px] font-semibold shadow-[0_4px_14px_rgba(34,81,255,0.35)] transition-all cursor-pointer"
        >
          <span>Get Directions</span>
          <ArrowRight size={15} className="stroke-[2.2]" />
        </a>
      </div>
    </div>
  );
}
