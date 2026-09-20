'use client';

import React, { useState, useEffect } from 'react';
import { AlertTriangle, X, Phone, MessageSquare, ExternalLink, Hammer } from 'lucide-react';

export default function DevelopmentPhaseButton() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-dev-modal', handleOpen);
    return () => window.removeEventListener('open-dev-modal', handleOpen);
  }, []);

  return (
    <>
      {/* Floating Bottom-Left Button */}
      <div className="fixed bottom-[20px] left-[20px] z-[300]">
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#0B1E36]/95 hover:bg-[#0B1E36] text-white text-xs font-semibold border border-white/20 shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-105 cursor-pointer"
          aria-label="Website is in development phase"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
          </span>
          <span className="tracking-wide">Website in Development Phase</span>
        </button>
      </div>

      {/* Informational Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div
            className="fixed inset-0"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10">
            
            {/* Top Amber Accent Bar */}
            <div className="h-1.5 w-full bg-amber-500" />

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                    <Hammer size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600 block">
                      Active Preparation
                    </span>
                    <h3 className="text-base font-bold text-slate-900 font-serif">
                      Website in Development Phase
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                This website is currently under active development and optimization. Certain sections, practice documents, and tools are undergoing continuous review to adhere strictly to ICAI guidelines and statutory accuracy standards.
              </p>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 mb-5 space-y-1">
                <div className="font-bold text-[#0B1E36]">Need Immediate Advisory or Filing Assistance?</div>
                <div className="text-slate-500 text-[11px]">
                  Our office remains fully operational. Contact our practice desk directly:
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+917021349102"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#1a385c] text-white text-xs font-semibold transition-colors shadow-sm"
                >
                  <Phone size={13} />
                  <span>Call Office</span>
                </a>
                <a
                  href="https://wa.me/917021349102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba56] text-white text-xs font-semibold transition-colors shadow-sm"
                >
                  <MessageSquare size={13} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  Dismiss &amp; Continue Browsing
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
