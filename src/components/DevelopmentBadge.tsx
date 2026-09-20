'use client';

import React, { useState } from 'react';
import { AlertCircle, X } from 'lucide-react';

export default function DevelopmentBadge() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[250] flex items-center gap-2.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white px-3.5 py-2 rounded-full shadow-2xl border border-white/20 animate-bounce-subtle select-none">
      {/* Live Pulsing Dot */}
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
      </span>

      {/* Warning Icon & Label */}
      <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
        <AlertCircle size={13} className="shrink-0" />
        <span>Development Phase — Preview</span>
      </div>

      {/* Dismiss Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="ml-1 p-0.5 hover:bg-white/20 rounded-full transition-colors cursor-pointer text-white/90 hover:text-white"
        title="Hide development indicator"
        aria-label="Dismiss development notice"
      >
        <X size={12} />
      </button>
    </div>
  );
}
