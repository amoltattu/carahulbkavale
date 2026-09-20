'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import SchemaMarkup from '@/components/SchemaMarkup';
import { Mail, Phone, Clock, CheckCircle2, ArrowRight, ExternalLink, Send, Copy, Check } from 'lucide-react';
import { setStoreData } from '@/utils/store';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    consent: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    const addressText = "Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opp. Lane No. 6, Beside Laxman Hotel, Prabhat Road, Pune – 411004, Maharashtra, India.";
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || !form.consent) return;

    // 1. Local DB store for admin panel
    setStoreData.addInquiry({
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: `${form.message} (Company: ${form.company || 'N/A'})`,
      service: form.service || 'General Inquiry'
    });

    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'generate_lead', {
        event_category: 'Contact',
        event_label: 'Contact_Form_Submission',
        value: 1
      });
    }

    // 2. Dispatch to Web3Forms Email Backend
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '199549cd-32b8-4f66-a945-33b0f6e97774';

    try {
      if (accessKey) {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New Contact Inquiry from ${form.name}`,
            from_name: 'Rahul B. Kavale & Co. Website',
            name: form.name,
            email: form.email,
            phone: form.phone || 'N/A',
            company: form.company || 'N/A',
            service: form.service || 'General Inquiry',
            message: form.message
          })
        });
      }
    } catch (err) {
      console.error('Form submission dispatch error:', err);
    }

    setSubmitted(true);
    setForm({ name: '', company: '', email: '', phone: '', service: '', message: '', consent: false });
    setTimeout(() => setSubmitted(false), 6000);
    window.dispatchEvent(new Event('db-updated'));
  };

  return (
    <div className="bg-white min-h-screen text-slate-800">
      <SchemaMarkup type="LocalBusiness" data={{}} />

      {/* ── 1. PAGE HERO ── */}
      <section className="bg-[#0B1E36] text-white pt-36 pb-20 border-b border-white/15 relative overflow-hidden">
        {/* Background Image with Scrim */}
        <figure className="absolute inset-0 z-0 margin-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=75"
            alt=""
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/75 to-[#0B1E36]/55" />
        </figure>

        {/* Ambient gradient clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/30 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/25 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/20 rounded-full blur-[110px] pointer-events-none z-0" />


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif text-white leading-tight mb-5">
            We&rsquo;d love to <span className="italic font-normal text-white">hear from you.</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed mb-6 max-w-2xl">
            Ask a question, or get in touch here. If you&rsquo;re interested in working at Rahul B. Kavale &amp; Co., check out our{' '}
            <Link href="/careers" className="text-white font-semibold underline underline-offset-4 decoration-white/70 hover:text-blue-300 transition-colors">
              careers page
            </Link>.
          </p>
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <Clock size={14} className="text-[#2251ff] shrink-0" />
              <span><span className="font-semibold text-white">Mon – Sat:</span> 9:00 AM – 6:30 PM &nbsp;·&nbsp; <span className="text-slate-400">Closed Sundays &amp; Public Holidays</span></span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:carahulbkavaleandco21@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/15 hover:border-[#2251ff]/60 text-white text-sm font-medium transition-all"
            >
              <Mail size={15} />
              carahulbkavaleandco21@gmail.com
            </a>
            <a
              href="tel:+917021349102"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white/15 hover:border-[#2251ff]/60 text-white text-sm font-medium transition-all"
            >
              <Phone size={15} />
              +91 70213 49102
            </a>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'Contact' }]} />

      {/* ── 2. CONTACT FORM + SIDEBAR ── */}
      <section className="pt-8 lg:pt-12 pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* LEFT: Form */}
            <div className="lg:col-span-8">
              {/* Section header */}
              <div className="mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B1E36] leading-tight tracking-tight">
                  Contact <span className="italic font-serif font-medium text-[#2251ff]">Us.</span>
                </h2>
              </div>

              {submitted ? (
                <div className="text-center py-16 px-6 bg-emerald-50 border border-emerald-100 rounded-3xl space-y-5">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1E36] font-serif">Message Sent Successfully!</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for writing. Our practice desk will review your details and route them to the appropriate partner within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-[#0B1E36] uppercase tracking-wider">Full Name <span className="text-red-500">*</span></span>
                    <input
                      type="text"
                      required
                      placeholder="Aditi Rao"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#f8fafc] border border-slate-300 focus:border-[#2251ff] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2251ff] px-4 py-3.5 rounded-none text-sm text-[#0B1E36] placeholder:text-slate-400 transition-all"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="flex flex-col gap-2">
                      <span className="text-xs font-semibold text-[#0B1E36] uppercase tracking-wider">Email <span className="text-red-500">*</span></span>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-[#f8fafc] border border-slate-300 focus:border-[#2251ff] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2251ff] px-4 py-3.5 rounded-none text-sm text-[#0B1E36] placeholder:text-slate-400 transition-all"
                      />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="text-xs font-semibold text-[#0B1E36] uppercase tracking-wider">Phone <span className="text-red-500">*</span></span>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98 0000 0000"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-[#f8fafc] border border-slate-300 focus:border-[#2251ff] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2251ff] px-4 py-3.5 rounded-none text-sm text-[#0B1E36] placeholder:text-slate-400 transition-all"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-[#0B1E36] uppercase tracking-wider">Inquiry Message <span className="text-red-500">*</span></span>
                    <textarea
                      rows={4}
                      required
                      placeholder="Briefly describe your statutory audit, GST litigation support, or tax inquiry…"
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-[#f8fafc] border border-slate-300 focus:border-[#2251ff] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2251ff] px-4 py-3.5 rounded-none text-sm text-[#0B1E36] placeholder:text-slate-400 transition-all resize-none"
                    />
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={e => setForm({ ...form, consent: e.target.checked })}
                      className="mt-0.5 accent-[#2251ff]"
                    />
                    <span className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                      I'm happy to be contacted about this enquiry by phone or email. <span className="text-red-500">*</span>
                    </span>
                  </label>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-8 py-4 rounded-full text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Send size={15} />
                      <span>SEND</span>
                    </button>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      By submitting, you agree to be contacted by Rahul B. Kavale &amp; Co. We never share your details with third parties.
                    </p>
                  </div>

                </form>
              )}
            </div>

            {/* RIGHT: Contact Details & Map Sidebar */}
            <div className="lg:col-span-4 space-y-3">

              {/* Direct Phone & Email Quick Contact Card */}
              <div className="bg-white text-slate-900 p-3 rounded-none border border-slate-200 shadow-xs">
                <div className="space-y-2">
                  <a
                    href="tel:+917021349102"
                    className="flex items-center gap-2.5 p-2 bg-[#f8fafc] border border-slate-100 hover:border-[#2251ff] hover:bg-white transition-all rounded-none text-slate-700 group"
                  >
                    <div className="w-7 h-7 rounded-none bg-blue-50 text-[#2251ff] group-hover:bg-[#2251ff] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Phone size={12} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider leading-none mb-0.5">Phone / WhatsApp</span>
                      <span className="text-xs font-bold text-slate-900 group-hover:text-[#2251ff] transition-colors truncate block">+91 70213 49102</span>
                    </div>
                  </a>

                  <a
                    href="mailto:carahulbkavaleandco21@gmail.com"
                    className="flex items-center gap-2.5 p-2 bg-[#f8fafc] border border-slate-100 hover:border-[#2251ff] hover:bg-white transition-all rounded-none text-slate-700 group"
                  >
                    <div className="w-7 h-7 rounded-none bg-blue-50 text-[#2251ff] group-hover:bg-[#2251ff] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Mail size={12} />
                    </div>
                    <div className="min-w-0 overflow-hidden">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider leading-none mb-0.5">Email Inquiry</span>
                      <span className="text-[11px] font-bold text-slate-900 group-hover:text-[#2251ff] transition-colors truncate block">
                        carahulbkavaleandco21@gmail.com
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Head Office Address & Location Card */}
              <div className="bg-white rounded-none border border-slate-200 shadow-xs p-3.5 overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1E36]">Office Address &amp; Hours</h3>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="text-[10px] font-semibold text-[#2251ff] hover:text-[#1a3fd4] flex items-center gap-1 shrink-0 cursor-pointer bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded-full border border-blue-200 transition-colors"
                    title="Copy address to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check size={10} className="text-emerald-600" />
                        <span className="text-emerald-600 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={10} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-slate-600 text-xs leading-snug mb-2 font-light">
                  Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opp. Lane No. 6, Beside Laxman Hotel, Prabhat Road, Pune – 411004.
                </p>

                <div className="p-2 bg-slate-50 border border-slate-100 text-[11px] text-slate-600 mb-2 space-y-0.5">
                  <div className="font-semibold text-[#0B1E36]">Mon – Sat: 9:00 AM – 6:30 PM</div>
                  <div className="text-slate-400 text-[10px]">Closed Sundays &amp; Public Holidays</div>
                </div>

                {/* Embedded Map */}
                <div className="w-full h-24 rounded-none overflow-hidden border border-slate-200 mb-2">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d10599.227418301542!2d73.836693!3d18.513815!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfc33837253d%3A0xa6a4490dc1ef018e!2sRahul%20B%20Kavale%20%26%20Co!5e1!3m2!1sen!2sin!4v1786802364135!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Rahul B Kavale & Co. Location Map"
                  />
                </div>
                <a
                  href="https://www.google.com/maps/place/Rahul+B+Kavale+%26+Co/@18.513815,73.8366934,17z/data=!4m6!3m5!1s0x3bc2bf313837253d:0x9aa4490dc1ef018e!8m2!3d18.513816!4d73.8366811!16s%2Fg%2F11sbpx0311"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2251ff] hover:bg-[#1a3fd4] text-white text-xs font-semibold transition-all shadow-sm"
                >
                  Get Directions <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
