'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function BlogNewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  if (subscribed) {
    return (
      <div className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-full text-xs font-semibold">
        <CheckCircle2 size={16} />
        <span>Thank you for subscribing! Check your inbox soon.</span>
      </div>
    );
  }

  return (
    <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto w-full px-2" onSubmit={handleSubmit}>
      <input
        type="email"
        name="nl-email"
        placeholder="you@company.com"
        required
        className="w-full sm:flex-1 bg-white/10 text-white placeholder-slate-400 border border-white/20 focus:border-[#2251ff] focus:bg-white/15 px-5 py-3.5 rounded-full text-sm outline-none transition-all"
        aria-label="Email address"
        autoComplete="email"
      />
      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-bold px-7 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-[#2251ff]/30 shrink-0 cursor-pointer"
      >
        <span>Subscribe</span>
        <ArrowRight size={14} />
      </button>
    </form>
  );
}
