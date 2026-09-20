'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ArrowRight, 
  ChevronDown, 
  CheckCircle2, 
  Briefcase, 
  FileText, 
  ArrowUpRight, 
  BookOpen, 
  Activity, 
  Layers, 
  Check,
  MapPin,
  ExternalLink
} from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import SchemaMarkup from './SchemaMarkup';
import CtaSupportBanner from './CtaSupportBanner';
import { ServiceDetails, servicesData } from '@/data/servicesData';
import { setStoreData } from '@/utils/store';
import { ShineBorder } from '@/components/ui/ShineBorder';

interface ServicePageLayoutProps {
  service: ServiceDetails;
  relatedServices: { title: string; slug: string; category: string }[];
}

const ON_THIS_PAGE_ITEMS = [
  { id: 'intro', label: 'Overview' },
  { id: 'what-we-do', label: 'What we do' },
  { id: 'engagement-works', label: 'How engagement works' },
  { id: 'faqs', label: 'General questions' },
  { id: 'related', label: 'Related services' },
];

export default function ServicePageLayout({ service, relatedServices }: ServicePageLayoutProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeSection, setActiveSection] = useState<string>('svc-overview');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = ON_THIS_PAGE_ITEMS.length - 1; i >= 0; i--) {
        const item = ON_THIS_PAGE_ITEMS[i];
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPos >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const triggerConsultation = () => {
    window.dispatchEvent(new Event('open-consultation'));
  };

  // Determine a hero image based on the service slug
  const getHeroImage = (slug: string) => {
    switch (slug) {
      case 'audit-assurance':
        return '/images/home/why-ethical.jpg';
      case 'registration-return':
        return '/images/home/why-tailored.jpg';
      case 'assessment':
        return '/images/home/why-robust.jpg';
      case 'incorporation':
        return '/images/home/why-global.jpg';
      default:
        return '/images/home/why-partnering.jpg';
    }
  };

  return (
    <div className="bg-[#fcfcfd] min-h-screen text-slate-900 font-sans pb-0">
      {/* Schema Injection */}
      <SchemaMarkup type="Service" data={service} />
      <SchemaMarkup type="FAQPage" data={service.faqs} />
      <SchemaMarkup
        type="BreadcrumbList"
        data={[
          { name: 'Services', item: 'https://carahulbkavaleandco.com/services' },
          { name: service.categoryLabel, item: `https://carahulbkavaleandco.com/services/${service.category}` },
          { name: service.title, item: `https://carahulbkavaleandco.com/services/${service.category}/${service.slug}` }
        ]}
      />

      {/* ── 1. TOP HERO BANNER (Full-Bleed Image Background with Scrim & Ambient Clouds) ── */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-center pt-20 sm:pt-24 pb-14 sm:pb-16 px-6 overflow-hidden bg-[#0B1E36] text-white">
        {/* Background Image with Soft Faint Dark Overlay Scrim */}
        <div className="absolute inset-0 z-0">
          <Image
            src={getHeroImage(service.slug)}
            fill
            priority
            sizes="100vw"
            alt={service.title}
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/85 via-[#0B1E36]/60 to-[#0B1E36]/30 pointer-events-none" />
        </div>

        {/* Soft Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/30 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/20 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            
            {/* Left Column (Cols 1-7): Category Tag + Giant Serif Service Title */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-block bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-md border border-white/20">
                  {service.categoryLabel}
                </span>
                <span className="text-white/40">•</span>
                <span className="text-xs text-white/70 font-medium">
                  Rahul B. Kavale &amp; Co.
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12]">
                {service.title}
              </h1>
            </div>

            {/* Right Column (Cols 8-12): Description + Action CTA Buttons */}
            <div className="lg:col-span-5 space-y-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/15">
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-light">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={triggerConsultation}
                  className="inline-flex items-center gap-2 bg-white text-[#0B1E36] hover:bg-slate-100 font-semibold text-xs px-5 py-2.5 rounded-full transition-all shadow-xs cursor-pointer"
                >
                  Schedule a consultation <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#svc-overview"
                  className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all cursor-pointer"
                >
                  Read our approach
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── BREADCRUMB STRIP BAR ── */}
      <Breadcrumb
        items={[
          { label: 'Services', href: '/services' },
          { label: service.categoryLabel, href: `/services/${service.category}` },
          { label: service.title }
        ]}
      />

      {/* ── 2. BODY CONTENT & SIDEBAR (3-Column Layout: 3-6-3) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-8 sm:py-12" id="svc-overview">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* ── LEFT COLUMN (Cols 1-3): Clean & Minimalist Navigation ── */}
          <aside className="lg:col-span-3 hidden lg:block sticky top-28 space-y-6 text-left">
            
            {/* Simple, Clean "On This Page" Table of Contents */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                On this page
              </span>
              <nav className="flex flex-col border-l border-slate-200" aria-label="Table of contents">
                {ON_THIS_PAGE_ITEMS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className={`text-[13px] py-1.5 pl-3.5 -ml-px border-l-2 transition-all leading-normal truncate ${
                        isActive
                          ? 'border-[#2251ff] text-[#2251ff] font-semibold'
                          : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300 font-normal'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* ── MAIN SERVICE CONTENT AREA (Expanded to lg:col-span-9) ── */}
          <article className="lg:col-span-9 space-y-10">
            
            {/* INTRO */}
            <div id="intro" className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line border-l-2 border-[#0B1E36] pl-5">
              {service.introduction}
            </div>

            {/* OVERVIEW / WHAT WE DO */}
            <div id="what-we-do" className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">What we do</h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Our work in this practice group is structured around the records, deadlines, and decisions involved:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="list">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5 p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                    <span className="w-4 h-4 rounded-full bg-[#0B1E36]/10 flex items-center justify-center text-[#0B1E36] shrink-0 mt-0.5" aria-hidden="true">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span className="text-slate-700 text-xs leading-relaxed font-normal">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* HOW IT WORKS */}
            <div id="engagement-works" className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">How the engagement works</h2>
              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3">
                <p>{service.complianceRelevance}</p>
                {service.businessScenarios && service.businessScenarios.map((scenario, idx) => (
                  <p key={idx}>{scenario}</p>
                ))}
              </div>
            </div>

            {/* 3 CALLOUT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.whatWeDo.slice(0, 3).map((item, index) => (
                <div key={index} className="p-4 bg-white border border-slate-200/80 rounded-xl hover:border-[#2251ff]/40 transition-colors shadow-2xs space-y-2">
                  <h3 className="font-bold text-xs text-slate-900">{item.title}</h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* FAQ ACCORDION */}
            <div id="faqs" className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">General questions</h2>
              <div className="space-y-2.5">
                {service.faqs.map((faq, idx) => (
                  <details 
                    key={idx} 
                    className="group bg-white rounded-none border border-slate-200 overflow-hidden transition-all duration-200"
                    open={idx === openFaqIndex}
                  >
                    <summary 
                      onClick={(e) => {
                        e.preventDefault();
                        toggleFaq(idx);
                      }}
                      className="w-full px-5 py-3.5 flex items-center justify-between text-left font-semibold text-slate-900 hover:text-[#2251ff] transition-colors gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-serif font-bold text-[#0B1E36]/60">0{idx + 1}</span>
                        <span className="text-xs sm:text-sm font-semibold">{faq.q}</span>
                      </div>
                      <ChevronDown
                        className={`text-slate-400 shrink-0 transition-transform duration-300 group-open:rotate-180`}
                        size={15}
                      />
                    </summary>
                    <div className="px-5 pb-4 pt-1 border-t border-slate-100">
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* RELATED SERVICES */}
            {relatedServices.length > 0 && (
              <div id="related" className="space-y-3 pt-4 border-t border-slate-200">
                <h2 className="text-lg font-serif font-bold text-slate-900">Related services</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedServices.map((rel, index) => (
                    <a
                      key={index}
                      href={`/services/${rel.category}/${rel.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 hover:bg-blue-50 border border-slate-200/90 hover:border-[#2251ff] text-slate-700 hover:text-[#2251ff] font-medium text-xs rounded-full transition-all group shadow-2xs"
                    >
                      <span>{rel.title}</span>
                      <ArrowUpRight size={12} className="text-slate-400 group-hover:text-[#2251ff] transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            )}



          </article>

        </div>
      </section>

      {/* ── 3. CLOSING CTA BANNER ── */}
      <section className="py-12 px-6 lg:px-8 max-w-7xl mx-auto">
        <CtaSupportBanner onScheduleClick={triggerConsultation} />
      </section>
    </div>
  );
}
