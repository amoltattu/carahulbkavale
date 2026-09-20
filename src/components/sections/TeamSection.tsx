'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, Award, X, CheckCircle2, ArrowUpRight, ShieldCheck, Briefcase } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

const LinkedInIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function TeamSection() {
  const [showBioModal, setShowBioModal] = useState<boolean>(false);

  const founder = {
    name: 'CA Rahul B. Kavale',
    role: 'Founder & Managing Proprietor',
    qualification: 'B.Com, FCA, DISA (ICAI)',
    copNo: 'COP No. 142850',
    specialization: 'Statutory Audits, Corporate Direct Tax Appeals, Business Structuring & Valuations',
    experience: '26+ Years Experience',
    image: '/images/home/ca_rahul_kavale_portrait.jpg',
    email: 'rahul.kavale@ca-kavale.in',
    bio: 'CA Rahul B. Kavale is the founding partner of Rahul B. Kavale & Co. With over 26 years of dedicated practice, he advises corporate boards, mid-market enterprises, and high-growth entities on complex statutory audits, appellate representation before CIT(A) & ITAT, and strategic capital structuring.',
    linkedin: 'https://www.linkedin.com/in/rahul-kavale-a1656624a/'
  };

  return (
    <section id="leadership" className="py-12 md:py-16 bg-white relative overflow-hidden border-t border-slate-200">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Typography & Details */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Title */}
            <div>
              <h2 className="font-sans text-slate-900 tracking-tight leading-[0.95] select-none">
                <span className="block text-5xl sm:text-6xl md:text-7xl font-bold text-slate-900">
                  Meet Our
                </span>
                <span className="block text-5xl sm:text-6xl md:text-7xl font-bold text-[#2251ff] mt-1.5">
                  Founder
                </span>
              </h2>
            </div>

            {/* Horizontal rule separator */}
            <div className="w-full h-px bg-slate-200 my-4" />

            {/* Role & Name Block */}
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-bold font-sans text-slate-900 tracking-tight">
                {founder.name}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {founder.qualification}
              </p>
            </div>

            {/* Core Specializations */}
            <div className="pt-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                CORE SPECIALIZATIONS
              </h4>
              <div className="space-y-2.5">
                {[
                  'Statutory & Internal Compliance Audits',
                  'Appellate Representation before CIT(A) & ITAT',
                  'Corporate Mergers, Restructuring & Business Valuations'
                ].map((spec, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm sm:text-base text-slate-800 font-medium">
                    <CheckCircle2 size={18} className="text-[#2251ff] shrink-0 stroke-[2]" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Cutout Portrait directly on Section Background with Floating Action Buttons */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end items-end relative">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[1/1.08] group">
              
              {/* Portrait Container without cards or borders */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating Buttons Overlay Over Bottom of Suit matching reference */}
              <div className="absolute bottom-4 left-4 sm:left-6 flex items-center gap-2.5 z-20">
                <Link
                  href="/about-us/leadership"
                  className="inline-flex items-center justify-center gap-2 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-bold px-7 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>FULL PROFILE &amp; BIO</span>
                  <ArrowUpRight size={14} className="stroke-[2.5]" />
                </Link>

                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 hover:bg-[#2251ff] hover:border-[#2251ff] hover:text-white text-slate-700 flex items-center justify-center transition-all shadow-sm shrink-0"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={15} />
                </a>
                <a
                  href={`mailto:${founder.email}`}
                  className="w-11 h-11 rounded-full bg-white border border-slate-200 hover:bg-[#2251ff] hover:border-[#2251ff] hover:text-white text-slate-700 flex items-center justify-center transition-all shadow-sm shrink-0"
                  aria-label="Email"
                >
                  <Mail size={15} />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Member Details Modal Popup */}
      {showBioModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setShowBioModal(false)} className="fixed inset-0 bg-[#0B1E36]/80 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-2xl z-10 overflow-hidden">
            <div className="h-1.5 w-full bg-[#2251ff]" />
            <button
              onClick={() => setShowBioModal(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden shrink-0 shadow-sm mx-auto md:mx-0 relative">
                <Image src={founder.image} alt={founder.name} fill className="object-cover object-top" />
              </div>

              <div className="space-y-4 text-center md:text-left flex-grow">
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-[#2251ff]">
                    {founder.role}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 font-serif">{founder.name}</h3>
                  <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                    <Award size={13} className="text-[#2251ff]" /> {founder.qualification}
                  </span>
                </div>

                <div className="space-y-2 text-xs md:text-sm">
                  <div>
                    <span className="block text-[11px] text-slate-400 font-bold uppercase tracking-wider">Practice Focus</span>
                    <span className="text-slate-800 font-medium">{founder.specialization}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 font-bold uppercase tracking-wider">Profile Overview</span>
                    <p className="text-slate-600 leading-relaxed mt-1">{founder.bio}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Practice Experience: <strong className="text-slate-900">{founder.experience}</strong></span>
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 bg-[#2251ff] hover:bg-[#0B1E36] text-white font-semibold rounded text-xs transition-colors flex items-center gap-1.5"
                  >
                    <LinkedInIcon size={12} /> LinkedIn Profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
