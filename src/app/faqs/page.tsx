'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import SchemaMarkup from '@/components/SchemaMarkup';
import { faqData, FAQItem } from '@/data/faqData';
import { ChevronDown, HelpCircle, ArrowRight, Search, CheckCircle2, Plus, Minus, FileText, Filter } from 'lucide-react';

export default function FAQsPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('direct-taxes');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'direct-taxes', label: 'Direct Taxes', link: '/services/income-tax' },
    { id: 'gst', label: 'GST', link: '/services/gst-services' },
    { id: 'company-incorporation', label: 'Company Incorporation', link: '/services/corporate-law' },
    { id: 'financial-audits', label: 'Financial Audits', link: '/services' }
  ];

  // Calculate matching FAQs per category
  const faqsByCategory = categories.map(cat => {
    const categoryFaqs = faqData.filter(f => f.category === cat.label);
    const filtered = categoryFaqs.filter(f => {
      const q = searchQuery.toLowerCase();
      return f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    });

    return {
      ...cat,
      totalCount: categoryFaqs.length,
      faqs: filtered
    };
  }).filter(cat => cat.faqs.length > 0);

  const totalResults = faqsByCategory.reduce((sum, cat) => sum + cat.faqs.length, 0);

  useEffect(() => {
    // Scroll handling for hash
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    document.querySelectorAll('section[data-category-section]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const toggleCategoryExpand = (catId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const breadcrumbItems = [
    { label: 'Home', link: '/' },
    { label: 'FAQs' }
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen text-slate-800 font-sans">
      {/* ── 1. SEO SCHEMAS ── */}
      <SchemaMarkup type="FAQPage" data={faqData} />
      <SchemaMarkup
        type="BreadcrumbList"
        data={[
          { name: 'Home', item: 'https://carahulbkavaleandco.vercel.app' },
          { name: 'FAQs', item: 'https://carahulbkavaleandco.vercel.app/faqs' }
        ]}
      />

      {/* ── 2. HERO BANNER (Standardized Template Design) ── */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-center pt-28 sm:pt-32 pb-16 px-6 overflow-hidden bg-[#0B1E36] text-white border-b border-white/15">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/faqs-hero-bg.png"
            alt="Chartered Accountant FAQ Knowledge Base"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/75 to-[#0B1E36]/40" />
        </div>

        {/* Soft Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/25 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block bg-white/10 text-white text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-white/20">
                105+ VERIFIED ANSWERS
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12]">
                Frequently Asked <span className="italic font-normal text-white">Questions</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                Expert answers on <span className="font-semibold text-white">Income Tax, GST Advisory, ROC Company Filings, and Financial Audits</span> answered by ICAI-registered Chartered Accountants in Pune.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'FAQs' }]} />

      {/* ── 3. MAIN FAQ LAYOUT (Sticky Sidebar + Live Search + Accordions) ── */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Bar Header */}
        <div className="max-w-4xl mx-auto mb-12">

          {/* Live Search Input */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-24 py-4 border border-slate-200/90 rounded-none leading-5 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2251ff] focus:border-[#2251ff] transition-all text-sm sm:text-base shadow-sm"
              placeholder="Search 105+ answers (e.g., 'GST refund', 'PAN link', 'Pune ROC')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 rounded-none bg-blue-50 text-[#2251ff] border border-blue-100">
                {totalResults} {totalResults === 1 ? 'result' : 'results'}
              </span>
            )}
          </div>
        </div>

        {/* 2-Column Desktop Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Sticky Category Navigation (Desktop) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-6">
            <div className="bg-white p-5 rounded-none border border-slate-200/80 shadow-xs">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Filter size={14} className="text-[#2251ff]" /> Practice Categories
              </h3>
              <nav className="space-y-1.5">
                {categories.map((cat) => {
                  const count = faqData.filter(f => f.category === cat.label).length;
                  const isActive = activeCategory === cat.id;

                  return (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      onClick={(e) => handleNavClick(e, cat.id)}
                      className={`flex items-center justify-between text-xs sm:text-sm font-semibold px-4 py-3 rounded-none transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#0B1E36] text-white shadow-md'
                          : 'bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-[#2251ff]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-none ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-200/60 text-slate-600'
                      }`}>
                        {count}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Direct Consultation Sidebar Card */}
            <div className="bg-gradient-to-br from-[#0B1E36] to-[#162a45] text-white p-6 rounded-none shadow-md space-y-4">
              <div className="w-9 h-9 rounded-none bg-blue-500/20 text-blue-300 flex items-center justify-center">
                <HelpCircle size={20} />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-white">Specific Tax Query?</h4>
                <p className="text-slate-300 text-xs mt-1 font-light leading-relaxed">
                  Consult directly with our Pune tax directors for scrutinies or notices.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-none bg-[#2251ff] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-sm"
              >
                Book Advisory Session <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* RIGHT COLUMN: FAQ Accordions grouped by category */}
          <main className="lg:col-span-9 space-y-12">
            {faqsByCategory.length === 0 ? (
              <div className="bg-white rounded-none p-12 text-center border border-slate-200/80 shadow-xs">
                <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold font-serif text-slate-800 mb-2">No matching questions found</h3>
                <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                  We couldn't find any questions matching "{searchQuery}". Try searching for terms like "ITR", "GST registration", "audit", or "PAN".
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-6 py-2.5 rounded-none bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-colors"
                >
                  Clear Search Filter
                </button>
              </div>
            ) : (
              faqsByCategory.map((section) => {
                const isExpanded = expandedCategories[section.id] || Boolean(searchQuery);
                const displayFaqs = isExpanded ? section.faqs : section.faqs.slice(0, 6);
                const hiddenCount = section.faqs.length - displayFaqs.length;

                return (
                  <section
                    key={section.id}
                    id={section.id}
                    data-category-section
                    className="scroll-mt-32 bg-white p-6 sm:p-8 rounded-none border border-slate-200/80 shadow-xs space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
                          {section.label}
                        </h2>
                      </div>
                      <Link
                        href={section.link}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2251ff] hover:underline shrink-0"
                      >
                        <span>Explore {section.label} Scope</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>

                    {/* FAQ Items Accordion */}
                    <div className="space-y-3.5">
                      {displayFaqs.map((faq) => {
                        const globalIndex = faqData.indexOf(faq);
                        const isOpen = openFaqIndex === globalIndex;

                        return (
                          <div
                            key={globalIndex}
                            className={`rounded-none border transition-all duration-200 overflow-hidden ${
                              isOpen
                                ? 'bg-blue-50/40 border-[#2251ff]/40 shadow-xs'
                                : 'bg-white border-slate-200/75 hover:border-slate-300'
                            }`}
                          >
                            <button
                              onClick={() => toggleFaq(globalIndex)}
                              aria-expanded={isOpen}
                              aria-controls={`faq-answer-${globalIndex}`}
                              className="w-full p-5 flex items-start justify-between text-left font-semibold text-slate-900 hover:text-[#2251ff] transition-colors gap-4 cursor-pointer"
                            >
                              <div className="flex items-start gap-3.5">
                                <span className={`w-7 h-7 rounded-none flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  isOpen ? 'bg-[#2251ff] text-white' : 'bg-slate-100 text-slate-500'
                                }`}>
                                  <HelpCircle size={15} />
                                </span>
                                <span className="text-sm sm:text-base font-serif leading-snug pt-0.5">
                                  {faq.q}
                                </span>
                              </div>
                              <span className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 border transition-all ${
                                isOpen ? 'bg-[#2251ff] text-white border-[#2251ff]' : 'bg-slate-50 text-slate-400 border-slate-200'
                              }`}>
                                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                              </span>
                            </button>

                            {isOpen && (
                              <div
                                id={`faq-answer-${globalIndex}`}
                                className="px-6 pb-6 pt-1 border-t border-slate-200/40 animate-fade-in"
                              >
                                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light pl-10 border-l-2 border-[#2251ff]/40 ml-3">
                                  {faq.a}
                                </p>
                                <div className="pl-13 pt-3 flex items-center gap-4 text-xs">
                                  <Link
                                    href={section.link}
                                    className="text-[#2251ff] font-bold hover:underline inline-flex items-center gap-1"
                                  >
                                    Read full practice guide <ArrowRight size={12} />
                                  </Link>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Show More Expander Button */}
                    {!searchQuery && hiddenCount > 0 && (
                      <div className="text-center pt-2 border-t border-slate-100">
                        <button
                          onClick={() => toggleCategoryExpand(section.id)}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-[#2251ff] text-slate-700 text-xs font-bold transition-all cursor-pointer border border-slate-200/80"
                        >
                          <span>Show {hiddenCount} More {section.label} Questions</span>
                          <ChevronDown size={14} />
                        </button>
                      </div>
                    )}
                  </section>
                );
              })
            )}
          </main>
        </div>
      </section>

      {/* ── 4. CLOSING CONVERSION CTA BANNER ── */}
      <section className="bg-[#0B1E36] text-white border-t border-white/10 py-16 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-5">
          <span className="inline-block bg-white/10 text-white text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/20">
            STILL HAVE UNRESOLVED INQUIRIES?
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold font-serif text-white">
            Consult a <span className="italic font-light text-[#2251ff]">Partner</span>
          </h3>
          <p className="text-slate-300 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Reserve a strategic direct session with our audit leads, tax directors, or secretarial advisors at our Pune office.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[#2251ff] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full transition-all shadow-lg hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              Consult a Partner <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 border border-white/20 hover:bg-white hover:text-[#0B1E36] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full transition-all inline-flex items-center gap-2"
            >
              Contact Head Office <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
