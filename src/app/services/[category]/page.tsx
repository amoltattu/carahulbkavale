import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { servicesData } from '@/data/servicesData';
import Breadcrumb from '@/components/Breadcrumb';
import ServicesDirectory from '@/components/ServicesDirectory';
import { Shield, ArrowRight, BookOpen, Star } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

interface CategoryProps {
  params: Promise<{
    category: string;
  }>;
}

const categoriesInfo: Record<string, { label: string; desc: string; banner: string; img: string }> = {
  'income-tax': {
    label: 'Income Tax',
    desc: 'Direct tax solutions including statutory audits, appellate representation before CIT(A) and ITAT, and corporate tax planning in Pune. Consultation available.',
    banner: 'Direct Taxation & Regulatory Practice',
    img: '/images/home/why-ethical.jpg'
  },
  'gst-services': {
    label: 'GST Services',
    desc: 'GST compliance services in Pune — return filing, refund processing, audit representation, and department scrutiny defense with 8+ years of practice.',
    banner: 'Goods & Services Tax Practice',
    img: '/images/home/why-tailored.jpg'
  },
  'corporate-law': {
    label: 'Corporate Law & Secretarial Practice',
    desc: 'Company and LLP incorporations, annual ROC compliances, secretarial documentation, and trademark registrations in Pune.',
    banner: 'Corporate Secretariat & Compliance',
    img: '/images/home/why-global.jpg'
  }
};

export async function generateStaticParams() {
  return [
    { category: 'income-tax' },
    { category: 'gst-services' },
    { category: 'corporate-law' }
  ];
}

export async function generateMetadata({ params }: CategoryProps): Promise<Metadata> {
  const resolvedParams = await params;
  const info = categoriesInfo[resolvedParams.category];
  if (!info) return { title: 'Practice Hub | Rahul B. Kavale & Co.' };

  return buildMetadata({
    title: `${
      resolvedParams.category === 'gst-services'
        ? 'GST Services in Pune – GST Advisory & Compliance | Rahul B. Kavale & Co.'
        : resolvedParams.category === 'income-tax'
        ? 'Income Tax Services Pune – Tax Filing, Audits & Appellate Practice | Rahul B. Kavale & Co.'
        : `${info.label} Practice & Compliance | Rahul B. Kavale & Co.`
    }`,
    description: info.desc,
    path: `/services/${resolvedParams.category}`,
    keywords: [
      info.label,
      `${info.label} services Pune`,
      `${info.label} advisory India`,
      `${info.label} consultant Pune`,
      'initial consultation chartered accountant',
    ],
  });
}

export default async function CategoryHubPage({ params }: CategoryProps) {
  const resolvedParams = await params;
  const categoryKey = resolvedParams.category;
  const info = categoriesInfo[categoryKey];

  if (!info) {
    notFound();
  }

  const isIncomeTax = categoryKey === 'income-tax';

  // Get all services belonging to this category, ensuring unique slugs
  const seenSlugs = new Set();
  const filteredServices = Object.values(servicesData).filter((s) => {
    if (s.category !== categoryKey) return false;
    if (seenSlugs.has(s.slug)) return false;
    seenSlugs.add(s.slug);
    return true;
  });

  return (
    <div className="bg-white min-h-screen text-slate-800">
      {/* ── 1. PAGE HERO (Template Design with Dark Navy #0B1E36 & Ambient Clouds) ── */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-center pt-28 sm:pt-32 pb-16 px-6 overflow-hidden bg-[#0B1E36] text-white border-b border-white/15">
        {/* Background Image with High Opacity (80%) */}
        <div className="absolute inset-0 z-0">
          <Image
            src={info.img}
            fill
            priority
            sizes="100vw"
            alt={`${info.label} Practice Hub`}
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            
            {/* Left Column (Cols 1-7): Category Title & Pill Buttons Below Title */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12]">
                {categoryKey === 'income-tax' && (
                  <>Income Tax <span className="italic font-light text-[#2251ff]">Practice</span></>
                )}
                {categoryKey === 'gst-services' && (
                  <>Goods &amp; Services <span className="italic font-light text-[#2251ff]">Tax</span></>
                )}
                {categoryKey === 'corporate-law' && (
                  <>Corporate Law &amp; <span className="italic font-light text-[#2251ff]">Secretariat</span></>
                )}
              </h1>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2251ff] hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-all shadow-md"
                >
                  All Services <ArrowRight size={14} />
                </a>
                {categoryKey !== 'income-tax' && (
                  <a
                    href="/services/income-tax"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-[#0B1E36] text-white text-xs sm:text-sm font-semibold transition-all"
                  >
                    Income Tax <ArrowRight size={14} />
                  </a>
                )}
                {categoryKey !== 'gst-services' && (
                  <a
                    href="/services/gst-services"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-[#0B1E36] text-white text-xs sm:text-sm font-semibold transition-all"
                  >
                    GST Advisory <ArrowRight size={14} />
                  </a>
                )}
                {categoryKey !== 'corporate-law' && (
                  <a
                    href="/services/corporate-law"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 hover:bg-white hover:text-[#0B1E36] text-white text-xs sm:text-sm font-semibold transition-all"
                  >
                    Corporate Law <ArrowRight size={14} />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column (Cols 8-12): Description */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                {info.desc}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Services List Directory with Sub-Groupings & Live Search */}
      <section className="pb-24 pt-0">
        <ServicesDirectory
          allServices={Object.values(servicesData)}
          initialCategory={categoryKey as any}
          breadcrumbItems={[
            { label: 'Services', href: '/services' },
            { label: info.label }
          ]}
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
              href="/consultation"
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
