import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, ArrowRight, Search, PhoneCall } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-[#0B1E36] min-h-screen text-white flex flex-col justify-between relative overflow-hidden selection:bg-[#2251ff] selection:text-white">
      {/* Background Ambient Glow Clouds */}
      <div className="absolute -top-32 -left-20 w-[600px] h-[600px] bg-blue-600/25 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-500/20 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute -bottom-24 left-1/3 w-[500px] h-[500px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Top Header Placeholder / Spacer */}
      <div className="pt-24 sm:pt-32" />

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-12 relative z-10 text-center flex-1 flex flex-col items-center justify-center space-y-8">
        {/* Logo Badge */}
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center p-3 shadow-2xl animate-pulse">
          <Image
            src="/logo2.webp"
            alt="Rahul B. Kavale & Co."
            width={44}
            height={44}
            className="object-contain"
          />
        </div>

        {/* Big 404 Watermark Label */}
        <div className="space-y-2">
          <span className="text-7xl sm:text-8xl md:text-9xl font-serif font-extrabold text-white/15 tracking-tighter block select-none">
            404
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight -mt-8 sm:-mt-12">
            Page Not <span className="italic font-normal text-[#2251ff]">Found</span>
          </h1>
        </div>

        {/* Description Text */}
        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-lg font-light leading-relaxed">
          The page or statutory resource you are looking for does not exist, has been removed, or was relocated.
        </p>

        {/* Action Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 cursor-pointer"
          >
            <Home size={15} />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Explore Practice Services</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Quick Links Footer Bar inside 404 Page */}
        <div className="pt-10 border-t border-white/10 w-full max-w-md mt-8">
          <p className="text-xs text-slate-400 font-medium mb-3">Need direct assistance?</p>
          <div className="flex items-center justify-center gap-6 text-xs text-slate-300">
            <Link href="/contact" className="hover:text-[#2251ff] transition-colors flex items-center gap-1.5 font-semibold">
              <PhoneCall size={13} className="text-[#2251ff]" /> Contact Desk
            </Link>
            <span>·</span>
            <Link href="/faqs" className="hover:text-[#2251ff] transition-colors flex items-center gap-1.5 font-semibold">
              <Search size={13} className="text-[#2251ff]" /> Search FAQs
            </Link>
          </div>
        </div>
      </main>

      {/* Footer copyright spacer */}
      <footer className="py-6 text-center text-xs text-slate-400 relative z-10 border-t border-white/5">
        &copy; {new Date().getFullYear()} Rahul B. Kavale &amp; Co. All rights reserved.
      </footer>
    </div>
  );
}
