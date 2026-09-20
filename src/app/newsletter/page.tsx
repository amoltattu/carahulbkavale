'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Mail, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  BellRing, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Calendar, 
  Check, 
  AlertCircle,
  Building,
  User,
  Layers
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import SchemaMarkup from '@/components/SchemaMarkup';
import CtaSupportBanner from '@/components/CtaSupportBanner';

const PAST_BULLETINS = [
  {
    issue: 'Issue #48',
    date: 'August 2026',
    title: 'Demystifying Section 43B(h) MSME 45-Day Payment Mandate for Corporate Buyers',
    excerpt: 'Comprehensive analysis of statutory disallowance under Section 43B(h), vendor classification registers, 15 vs 45-day contract terms, and preparing for year-end statutory audit scrutiny.',
    topics: ['Income Tax', 'MSME & Startups', 'Audit Compliance'],
    readTime: '4 min read'
  },
  {
    issue: 'Issue #47',
    date: 'July 2026',
    title: 'Union Budget Direct Tax Overhaul: Capital Gains Rationalization & Corporate Surtax',
    excerpt: 'Key takeaways from the Finance Act amendments: long-term capital gains tax restructuring, angel tax repeal, and revised tax audit thresholds under Section 44AB.',
    topics: ['Direct Tax', 'Union Budget', 'Corporate Finance'],
    readTime: '6 min read'
  },
  {
    issue: 'Issue #46',
    date: 'June 2026',
    title: 'GST Council Decisions: Rule 37A Input Tax Credit Reversals & Automated DRC-01C Notices',
    excerpt: 'Strategic guidance on handling auto-generated GST scrutiny notices, cross-checking GSTR-2B vs purchase registers, and mitigating vendor non-compliance risks.',
    topics: ['GST Advisory', 'Input Tax Credit', 'Litigation'],
    readTime: '5 min read'
  },
  {
    issue: 'Issue #45',
    date: 'May 2026',
    title: 'MCA V3 Portal Enforcement: AOC-4 XBRL Strictures & Director DIR-3 Web KYC',
    excerpt: 'Ministry of Corporate Affairs annual compliance playbook for Private Limited companies, Ind AS XBRL taxonomy requirements, and avoiding ₹100/day late filing penalties.',
    topics: ['Corporate Law', 'MCA V3', 'Secretarial'],
    readTime: '5 min read'
  }
];

export default function NewsletterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    designation: '',
    topics: {
      directTax: true,
      gst: true,
      corporateLaw: true,
      startupsMsme: false,
      audits: false,
    },
    frequency: 'monthly-plus-urgent',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleTopicToggle = (topicKey: keyof typeof formData.topics) => {
    setFormData(prev => ({
      ...prev,
      topics: {
        ...prev.topics,
        [topicKey]: !prev.topics[topicKey]
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage('Please fill in your name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API subscription dispatch and localStorage persistence
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);

      if (typeof window !== 'undefined') {
        try {
          const subscribers = JSON.parse(localStorage.getItem('rbk_newsletter_subscribers') || '[]');
          subscribers.push({
            ...formData,
            subscribedAt: new Date().toISOString()
          });
          localStorage.setItem('rbk_newsletter_subscribers', JSON.stringify(subscribers));
        } catch {
          // ignore localStorage restrictions
        }
      }
    }, 800);
  };

  return (
    <>
      <SchemaMarkup
        type="BreadcrumbList"
        data={[
          { name: "Home", item: "https://www.rahulbkavaleandco.com" },
          { name: "Regulatory Dispatch", item: "https://www.rahulbkavaleandco.com/newsletter" },
        ]}
      />

      <div className="bg-[#ffffff] min-h-screen font-sans pb-20">
        
        {/* ── HERO HEADER BANNER ── */}
        <section className="relative bg-[#0B1E36] text-white pt-28 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-12 overflow-hidden min-h-[340px] sm:min-h-[380px] flex items-center">
          
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/home/why-global.jpg"
              alt="The Chartered Regulatory Dispatch"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#143ea0]/92 via-[#0f2f79]/88 to-[#071638]/92 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e2c70]/40 via-transparent to-[#071638]/60" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider uppercase text-blue-200">
                  <BellRing size={12} className="text-blue-300" />
                  <span>The Chartered Regulatory Dispatch</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
                  <span className="block font-sans font-bold text-white">Monthly Tax &amp; Corporate</span>
                  <span 
                    className="block italic font-normal"
                    style={{
                      fontFamily: 'var(--font-playfair-display), Georgia, serif',
                      background: 'linear-gradient(135deg, #ffffff 0%, #b8d0ff 50%, #60a5fa 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Regulatory Intelligence
                  </span>
                </h1>
                <p className="text-slate-200 text-sm sm:text-base max-w-2xl font-light leading-relaxed pt-1">
                  Stay ahead of tax law changes, GST notifications, CBDT circulars, and MCA corporate governance rules. Curated specifically for CFOs, startup founders, and finance leaders.
                </p>
              </div>

              {/* Trust Badge */}
              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/15 text-slate-200 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#2251ff] flex items-center justify-center text-white shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold">Leadership Dispatch</p>
                    <p className="text-lg font-bold text-white">3,200+ Subscribers</p>
                  </div>
                </div>
                <ul className="text-xs text-slate-300 space-y-1 pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-blue-300" />
                    <span>Curated by Practicing Chartered Accountants</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-blue-300" />
                    <span>Zero spam &bull; Unsubscribe at any time</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-blue-300" />
                    <span>Urgent Flash Alerts for key statutory notifications</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* ── BREADCRUMB STRIP ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <Breadcrumb
            plain
            items={[
              { label: 'Regulatory Newsletter', href: '/newsletter' },
            ]}
          />
        </div>

        {/* ── MAIN CONTENT: FORM + PAST BULLETINS ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: Subscription Form */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                
                {isSubscribed ? (
                  <div className="text-center py-10 space-y-4 animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={36} />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-2xl font-bold text-slate-900">Subscription Confirmed!</h2>
                      <p className="text-slate-600 text-sm max-w-md mx-auto">
                        Thank you, <strong>{formData.name}</strong>. You have been successfully subscribed to <em>The Chartered Regulatory Dispatch</em>.
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      A welcome summary and recent bulletin have been dispatched to <strong>{formData.email}</strong>.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => setIsSubscribed(false)}
                        className="px-5 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                      >
                        Modify Preferences
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    <div className="space-y-1 pb-2 border-b border-slate-100">
                      <h2 className="text-xl sm:text-2xl font-bold text-[#0B1E36]">
                        Subscribe to The Regulatory Dispatch
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500">
                        Receive monthly executive compliance digests and high-priority statutory notification alerts directly in your inbox.
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Personal & Organization Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <User size={12} className="text-[#2251ff]" />
                          <span>Full Name *</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rajesh Sharma"
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2251ff]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <Mail size={12} className="text-[#2251ff]" />
                          <span>Work Email Address *</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="rajesh@company.com"
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2251ff]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <Building size={12} className="text-[#2251ff]" />
                          <span>Company / Organization</span>
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. Acme Technologies Pvt Ltd"
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2251ff]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                          <span>Designation / Role</span>
                        </label>
                        <input
                          type="text"
                          value={formData.designation}
                          onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                          placeholder="e.g. Managing Director / CFO"
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2251ff]"
                        />
                      </div>

                    </div>

                    {/* Topic Preferences */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Select Regulatory Topics of Interest:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        
                        <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors text-xs font-medium text-slate-800">
                          <input
                            type="checkbox"
                            checked={formData.topics.directTax}
                            onChange={() => handleTopicToggle('directTax')}
                            className="rounded text-[#2251ff] focus:ring-[#2251ff] w-4 h-4 cursor-pointer"
                          />
                          <span>Income Tax &amp; CBDT Circulars</span>
                        </label>

                        <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors text-xs font-medium text-slate-800">
                          <input
                            type="checkbox"
                            checked={formData.topics.gst}
                            onChange={() => handleTopicToggle('gst')}
                            className="rounded text-[#2251ff] focus:ring-[#2251ff] w-4 h-4 cursor-pointer"
                          />
                          <span>GST Council &amp; CBIC Notifications</span>
                        </label>

                        <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors text-xs font-medium text-slate-800">
                          <input
                            type="checkbox"
                            checked={formData.topics.corporateLaw}
                            onChange={() => handleTopicToggle('corporateLaw')}
                            className="rounded text-[#2251ff] focus:ring-[#2251ff] w-4 h-4 cursor-pointer"
                          />
                          <span>Corporate Law &amp; MCA V3 Compliance</span>
                        </label>

                        <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors text-xs font-medium text-slate-800">
                          <input
                            type="checkbox"
                            checked={formData.topics.startupsMsme}
                            onChange={() => handleTopicToggle('startupsMsme')}
                            className="rounded text-[#2251ff] focus:ring-[#2251ff] w-4 h-4 cursor-pointer"
                          />
                          <span>Startup Funding, Valuation &amp; MSME</span>
                        </label>

                        <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors text-xs font-medium text-slate-800 sm:col-span-2">
                          <input
                            type="checkbox"
                            checked={formData.topics.audits}
                            onChange={() => handleTopicToggle('audits')}
                            className="rounded text-[#2251ff] focus:ring-[#2251ff] w-4 h-4 cursor-pointer"
                          />
                          <span>Statutory Audits, Ind AS &amp; Financial Reporting</span>
                        </label>

                      </div>
                    </div>

                    {/* Frequency Options */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Dispatch Frequency:
                      </span>
                      <div className="flex flex-wrap gap-4 text-xs text-slate-700">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="frequency"
                            value="monthly-plus-urgent"
                            checked={formData.frequency === 'monthly-plus-urgent'}
                            onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                            className="text-[#2251ff] focus:ring-[#2251ff]"
                          />
                          <span>Monthly Digest + Urgent Flash Bulletins (Recommended)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="frequency"
                            value="monthly-only"
                            checked={formData.frequency === 'monthly-only'}
                            onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                            className="text-[#2251ff] focus:ring-[#2251ff]"
                          />
                          <span>Monthly Digest Only</span>
                        </label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#2251ff] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <span>Configuring Your Subscription...</span>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Subscribe to Regulatory Dispatch</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
                      <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                      <span>We respect your privacy. No promotional third-party emails. Unsubscribe anytime.</span>
                    </div>

                  </form>
                )}

              </div>

            </div>

            {/* Right Column: Past Bulletins Archive Preview */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
                
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-[#2251ff]" />
                    <h3 className="text-base font-bold text-[#0B1E36]">Recent Bulletin Highlights</h3>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">Archive</span>
                </div>

                <div className="space-y-4">
                  {PAST_BULLETINS.map((bulletin, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:border-[#2251ff]/30 transition-all space-y-2"
                    >
                      <div className="flex items-center justify-between text-[10.5px] text-slate-400">
                        <span className="font-bold text-[#2251ff]">{bulletin.issue}</span>
                        <span>{bulletin.date} &bull; {bulletin.readTime}</span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-[#0B1E36] leading-snug">
                        {bulletin.title}
                      </h4>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {bulletin.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {bulletin.topics.map((t, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/blog"
                    className="w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 hover:border-[#2251ff] text-slate-700 hover:text-[#2251ff] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs"
                  >
                    <span>Read Full Editorial Articles on Our Blog</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* ── BOTTOM CTA ADVISORY BANNER ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CtaSupportBanner />
        </div>

      </div>
    </>
  );
}
