import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumb from '@/components/Breadcrumb';
import ServicesDirectory from '@/components/ServicesDirectory';
import { servicesData } from '@/data/servicesData';
import { ShieldCheck, Scale, Award, ArrowUpRight, ArrowRight } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Our Practice Areas & Services Directory | Rahul B. Kavale & Co.',
  description:
    'Explore the full audit, taxation, and secretarial practice portfolio of Rahul B. Kavale & Co. Direct and Indirect taxation compliance, corporate advisory, and registrations.',
  path: '/services',
  keywords: ['CA services Pune', 'income tax services India', 'GST services Pune', 'company registration services'],
});

export default function ServicesHubPage() {
  // Group services by category
  const categories = [
    {
      key: 'income-tax',
      label: 'Income Tax Practice',
      desc: 'Corporate and individual tax representations, scrutiny assessments, regular returns, and statutory tax audits.',
      icon: Award,
      items: Object.values(servicesData).filter(s => s.category === 'income-tax')
    },
    {
      key: 'gst-services',
      label: 'Goods & Services Tax',
      desc: 'State tax and commissioner representations, monthly filings, refund matching, and specialized DGGI search support.',
      icon: ShieldCheck,
      items: Object.values(servicesData).filter(s => s.category === 'gst-services')
    },
    {
      key: 'corporate-law',
      label: 'Corporate Secretariat',
      desc: 'Company incorporations, ROC filings, legal drafting of partnership deeds/agreements, and brand trademark services.',
      icon: Scale,
      items: Object.values(servicesData).filter(s => s.category === 'corporate-law')
    }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800">
      {/* ── 1. PAGE HERO (Template Design with Dark Navy #0B1E36 & High-Visibility Generated BG Image) ── */}
      <section className="relative min-h-[320px] sm:min-h-[460px] flex items-center pt-24 sm:pt-32 pb-8 sm:pb-16 px-4 sm:px-6 overflow-hidden bg-[#0B1E36] text-white border-b border-white/15">
        {/* Generated Background Image with High Opacity (80%) */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/services-hero-bg.png"
            fill
            priority
            sizes="100vw"
            alt="Rahul B. Kavale & Co. Services & Practice Areas"
            className="object-cover opacity-80"
          />
          {/* Soft Gradient Overlay Scrim to maintain text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/75 to-[#0B1E36]/40 pointer-events-none" />
        </div>

        {/* Soft Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/20 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-end">
            
            {/* Left Column (Cols 1-7): Main Title & Pill Buttons Below Title */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-5">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
                Our Practice <span className="italic">Services</span>
              </h1>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 pt-1">
                <Link
                  href="/services/income-tax"
                  className="inline-flex items-center justify-center bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs tracking-wide transition-all shadow-md hover:shadow-[#2251ff]/25 active:scale-95 cursor-pointer"
                >
                  Income Tax
                </Link>
                <Link
                  href="/services/gst-services"
                  className="inline-flex items-center justify-center bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs tracking-wide transition-all shadow-md hover:shadow-[#2251ff]/25 active:scale-95 cursor-pointer"
                >
                  GST Advisory
                </Link>
                <Link
                  href="/services/corporate-law"
                  className="inline-flex items-center justify-center bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs tracking-wide transition-all shadow-md hover:shadow-[#2251ff]/25 active:scale-95 cursor-pointer"
                >
                  Corporate Law
                </Link>
              </div>
            </div>

            {/* Right Column (Cols 8-12): Description */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-xs sm:text-base md:text-lg font-light leading-relaxed">
                Enterprise-grade financial advisory, auditing, direct and indirect taxation planning, corporate compliance, and digital accounting automation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Categories Catalog & Interactive Search Directory with Inline Breadcrumb */}
      <section className="pb-16 pt-0">
        <ServicesDirectory
          allServices={Object.values(servicesData)}
          breadcrumbItems={[{ label: 'Services' }]}
        />
      </section>

      {/* ── STUNNING CONSULTATION CTA BANNER ── */}
      <section className="py-20 bg-[#0B1E36] text-white relative overflow-hidden border-t border-white/10">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-20 right-10 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-6">
          <span className="inline-block bg-white/10 text-white text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-white/20">
            EXPERT ADVISORY SUPPORT
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Not sure which services <span className="italic font-light text-[#2251ff]">you need?</span>
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Consult with our senior tax and compliance partners in Pune to evaluate your specific corporate, GST, or individual audit scenario.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#2251ff] hover:bg-blue-600 text-white text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
            >
              Request a Consultation <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-[#0B1E36] text-white text-sm font-semibold transition-all duration-300"
            >
              Contact Our Office <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
