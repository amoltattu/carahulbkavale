'use client';

import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, X, Sparkles, ShieldCheck } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

interface LeadResource {
  id: string;
  title: string;
  category: string;
  description: string;
  pages: string;
  format: string;
  checklistItems: string[];
}

const RESOURCES: LeadResource[] = [
  {
    id: 'itr-checklist',
    title: 'ITR Documents Master Checklist 2026-27',
    category: 'Income Tax',
    description: 'Complete list of Form 16, AIS/TIS reconciliations, capital gain statements, and 80C/80D proofs required for clean ITR filing.',
    pages: '4-Page PDF Guide',
    format: 'PDF Download',
    checklistItems: ['AIS / TIS Statement Reconciliation', 'Form 16 / 16A Audit Verification', 'Capital Gains Realization Ledger']
  },
  {
    id: 'gst-toolkit',
    title: 'GST Registration & Compliance Toolkit',
    category: 'GST & Indirect Tax',
    description: 'Step-by-step documentation required for new GST registrations, SEZ LUT filings, and GSTR-2B ITC matching procedures.',
    pages: '6-Page Action Blueprint',
    format: 'PDF Download',
    checklistItems: ['Premises Proof & NOC Templates', 'Bank Account Validation Protocol', 'GSTR-2B Matching Checklist']
  },
  {
    id: 'startup-roadmap',
    title: 'Startup Compliance Calendar & Roadmap',
    category: 'Corporate & ROC',
    description: 'Statutory ROC MCA filing deadlines, DIR-3 KYC requirements, Series-A FEMA compliance checklists for founders.',
    pages: '8-Page Founder Manual',
    format: 'PDF Download',
    checklistItems: ['ROC AOC-4 & MGT-7 Timelines', 'FEMA FC-GPR 30-Day Window', 'ESOP Scheme Tax Milestones']
  }
];

export default function LeadMagnets() {
  const [selectedResource, setSelectedResource] = useState<LeadResource | null>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setDownloaded(true);
      setTimeout(() => {
        setDownloaded(false);
        setSelectedResource(null);
        setEmail('');
        setPhone('');
      }, 3000);
    }
  };

  return (
    <section id="lead-magnets" className="py-20 md:py-28 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold uppercase tracking-wider text-[#2251ff]">
            <FileText size={14} /> Free Advisory Resources
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 mt-3 tracking-tight">
            Downloadable Checklists &amp; Guides
          </h2>
          <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">
            Free statutory compliance blueprints prepared by our senior chartered accountants to help you organize documents faster.
          </p>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESOURCES.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-[#2251ff] transition-all duration-300 flex flex-col justify-between group border-t-4 border-t-[#2251ff] relative overflow-hidden"
            >
              <ShineBorder duration={18} />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2251ff] bg-blue-50 px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-slate-400 font-mono">
                    {item.pages}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-serif group-hover:text-[#2251ff] transition-colors leading-snug mb-3">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  {item.description}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-100 mb-6">
                  {item.checklistItems.map((chk, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle2 size={14} className="text-[#2251ff] shrink-0" />
                      <span>{chk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedResource(item)}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-[#2251ff] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                <Download size={14} /> Download Free PDF
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Download Lead Capture Modal */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelectedResource(null)} className="fixed inset-0 bg-[#0B1E36]/80 backdrop-blur-sm" />

          <div className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl z-10 overflow-hidden">
            <div className="h-1.5 w-full bg-[#2251ff]" />
            <button
              onClick={() => setSelectedResource(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="p-6 sm:p-8 space-y-4">
              <span className="text-xs uppercase font-bold tracking-wider text-[#2251ff]">
                Free Instant Download
              </span>
              <h3 className="text-xl font-bold font-serif text-slate-900 leading-snug">
                {selectedResource.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter your details below to receive the instant PDF download link on your WhatsApp &amp; Email.
              </p>

              {!downloaded ? (
                <form onSubmit={handleDownloadSubmit} className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Business Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#2251ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#2251ff]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-[#2251ff] hover:bg-[#0f2d59] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2 mt-2"
                  >
                    <Download size={14} /> Send Me PDF Copy
                  </button>
                </form>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 size={32} className="text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-emerald-900">PDF Download Sent!</h4>
                  <p className="text-xs text-emerald-700">Check your inbox or WhatsApp for your instant access link.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
