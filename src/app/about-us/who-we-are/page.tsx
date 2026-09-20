'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Mail,
  Check,
  ShieldCheck,
  Award,
  Scale,
  Globe,
  ArrowRight,
  Play,
  Heart,
  Users,
  Building2,
  Rocket,
  Plus,
  Minus,
  Briefcase,
  ChevronDown,
  Cpu,
  BookOpen,
  Sparkles,
  Zap,
  Target,
  FileCheck,
  CheckCircle2
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { ShineBorder } from '@/components/ui/ShineBorder';

export default function WhoWeArePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const services = [
    "Statutory Audit", "Internal Audit", "Tax Audit", "GST Advisory",
    "Income Tax Consultancy", "Company Incorporation", "ROC Compliance",
    "Accounting & Bookkeeping", "Payroll Processing", "Virtual CFO Services",
    "Financial Reporting", "Risk Advisory", "Due Diligence",
    "Startup Advisory", "Business Consulting"
  ];

  const highlights = [
    {
      icon: <ShieldCheck size={20} />,
      title: "Ethical Standards",
      desc: "We strictly follow the professional ethics, independence requirements, and quality standards established by the Institute of Chartered Accountants of India (ICAI)."
    },
    {
      icon: <Building2 size={20} />,
      title: "Bank Audit Experience",
      desc: "Empanelled with leading nationalized, cooperative, and private sector banks for statutory and specialized audit assignments."
    },
    {
      icon: <Cpu size={20} />,
      title: "Digital Compliance Solutions",
      desc: "We implement cloud-based accounting systems, automated compliance tracking, digital audits, and technology-enabled financial reporting."
    },
    {
      icon: <FileCheck size={20} />,
      title: "End-to-End Professional Services",
      desc: "From business registration to taxation, audits, compliance management, financial reporting, and advisory, we provide comprehensive support under one roof."
    },
    {
      icon: <Sparkles size={20} />,
      title: "Strategic Growth Advisory",
      desc: "We assist businesses in strengthening governance, improving financial performance, reducing risks, and scaling sustainably."
    }
  ];

  const whyChooseUs = [
    {
      title: "Industry Expertise",
      desc: "Our professionals have experience serving businesses across manufacturing, healthcare, IT, construction, real estate, education, retail, logistics, hospitality, financial services, and professional services.",
      gradient: "linear-gradient(135deg, rgba(34,81,255,0.82) 0%, rgba(26,63,212,0.88) 100%)",
      image: "/why-card-industry.png",
      num: "01"
    },
    {
      title: "Technology-Driven Practice",
      desc: "We leverage cloud accounting, digital documentation, automated compliance workflows, analytics, and secure collaboration platforms to improve efficiency and transparency.",
      gradient: "linear-gradient(135deg, rgba(109,40,217,0.82) 0%, rgba(76,29,149,0.88) 100%)",
      image: "/why-card-technology.png",
      num: "02"
    },
    {
      title: "Personalized Advisory",
      desc: "Every client receives tailored financial strategies aligned with their business objectives rather than one-size-fits-all solutions.",
      gradient: "linear-gradient(135deg, rgba(8,145,178,0.82) 0%, rgba(14,116,144,0.88) 100%)",
      image: "/why-card-advisory.png",
      num: "03"
    },
    {
      title: "Regulatory Excellence",
      desc: "We ensure complete compliance with Indian taxation laws, corporate regulations, accounting standards, and audit requirements while minimizing business risk.",
      gradient: "linear-gradient(135deg, rgba(5,150,105,0.82) 0%, rgba(4,120,87,0.88) 100%)",
      image: "/why-card-regulatory.png",
      num: "04"
    },
    {
      title: "Long-Term Partnership",
      desc: "Our objective is to become your trusted financial advisor throughout every stage of your business journey—from incorporation to expansion.",
      gradient: "linear-gradient(135deg, rgba(180,83,9,0.82) 0%, rgba(146,64,14,0.88) 100%)",
      image: "/why-card-partnership.png",
      num: "05"
    },
    {
      title: "Proven Track Record",
      desc: "Decades of combined experience with a consistent record of successful outcomes for startups, SMEs, corporates, NRIs, and high-net-worth individuals across India.",
      gradient: "linear-gradient(135deg, rgba(190,24,93,0.82) 0%, rgba(157,23,77,0.88) 100%)",
      image: "/why-card-trackrecord.png",
      num: "06"
    }
  ];

  const coreValues = [
    {
      title: "Integrity",
      desc: "We conduct every engagement with honesty, transparency, confidentiality, and professional ethics."
    },
    {
      title: "Excellence",
      desc: "We strive to exceed client expectations by maintaining the highest quality standards in every assignment."
    },
    {
      title: "Innovation",
      desc: "We continuously adopt modern accounting technologies, automation tools, and digital processes to improve service delivery."
    },
    {
      title: "Client Success",
      desc: "Our clients' growth is our success. Every recommendation is designed to create measurable business value."
    },
    {
      title: "Continuous Improvement",
      desc: "We invest in knowledge, technology, and professional development to remain ahead of changing business and regulatory environments."
    }
  ];

  const missionPillars = [
    {
      num: "01",
      title: "Partnering Business Growth",
      desc: "Helping organizations build stronger financial foundations through reliable advisory and compliance solutions.",
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M3 21c0-5 4-9 11-9s11 4 11 9"></path>
          <circle cx="14" cy="7" r="4"></circle>
        </svg>
      )
    },
    {
      num: "02",
      title: "Building a Sustainable Institution",
      desc: "Creating a future-ready professional services firm that consistently delivers value across generations.",
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M5 24V11l9-6 9 6v13"></path>
          <path d="M11 24v-7h6v7"></path>
        </svg>
      )
    },
    {
      num: "03",
      title: "Expertise Powered by Technology",
      desc: "Combining Chartered Accountancy expertise with digital innovation to improve client outcomes.",
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <circle cx="14" cy="14" r="10"></circle>
          <path d="M14 4v20M4 14h20"></path>
          <path d="M9 7l10 14M19 7 9 21"></path>
        </svg>
      )
    },
    {
      num: "04",
      title: "Global Perspective, Local Expertise",
      desc: "Serving businesses across India and international markets while understanding local regulatory requirements.",
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <circle cx="14" cy="14" r="10"></circle>
          <ellipse cx="14" cy="14" rx="5" ry="10"></ellipse>
          <path d="M4 14h20"></path>
        </svg>
      )
    },
    {
      num: "05",
      title: "Ethical Professional Practice",
      desc: "Maintaining transparency, accountability, confidentiality, and professional independence in every engagement.",
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M14 3 4 8v7c0 5 4 9 10 10 6-1 10-5 10-10V8l-10-5Z"></path>
          <polyline points="9,14 13,17 18,11"></polyline>
        </svg>
      )
    }
  ];

  const faqs = [
    {
      q: "What services does Rahul B. Kavale & Co. provide?",
      a: "Rahul B. Kavale & Co. offers statutory audit, internal audit, GST consultancy, income tax services, accounting, bookkeeping, ROC compliance, company registration, payroll, Virtual CFO services, financial advisory, due diligence, and business consulting."
    },
    {
      q: "Where is Rahul B. Kavale & Co. located?",
      a: "Our head office is located in Pune, Maharashtra, and we serve clients across India through a network of professionals and digital collaboration."
    },
    {
      q: "Who are your clients?",
      a: "We work with startups, MSMEs, private limited companies, LLPs, listed companies, manufacturing businesses, IT firms, healthcare organizations, educational institutions, real estate companies, and professionals."
    },
    {
      q: "Why choose Rahul B. Kavale & Co.?",
      a: "Clients choose us because of our professional expertise, ethical practices, technology-driven approach, personalized advisory, timely compliance, and long-term commitment to business growth."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="bg-white min-h-screen text-slate-800">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. PAGE HERO (Standardized Format Across All About Pages) */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-center pt-28 sm:pt-32 pb-16 px-6 overflow-hidden bg-[#0B1E36] text-white border-b border-white/15">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/who-we-are-hero-bg.png"
            alt="Who We Are"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/75 to-[#0B1E36]/40" />
        </div>

        {/* Blue Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/25 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12]">
                About <span className="italic font-normal text-white">Rahul B. Kavale &amp; Co.</span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/about-us/leadership"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>Leadership</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about-us/client-spread"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>Client Spread</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                Trusted Chartered Accountants Delivering <span className="font-semibold text-white">Audit, Taxation &amp; Advisory Services</span> Across Pune, Maharashtra, India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'About Us', href: '/about-us' }, { label: 'Who We Are' }]} />

      {/* 2. INTRODUCTION / WHO WE ARE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <h2 className="text-3xl font-bold font-serif text-primary-dark leading-tight">
              Proactive Financial Partners <span className="italic font-serif font-medium text-[#2251ff]">Committed to Growth</span>
            </h2>
          </aside>

          {/* Right Column */}
          <div className="lg:col-span-8 space-y-6 text-slate-600 leading-relaxed text-sm md:text-base">
            <div className="bg-[#f8fafc] border border-slate-200 p-5 rounded-none mb-6">
              <h3 className="font-sans font-bold text-slate-900 text-base mb-1">
                CA Rahul B. Kavale, FCA
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Founder &amp; Managing Proprietor | ICAI Membership No. 195431 | Certificate of Practice (COP) Holder
              </p>
            </div>

            <p className="text-lg text-primary-dark font-medium leading-relaxed">
              <span style={{ color: '#2251ff' }} className="font-semibold">Rahul B. Kavale &amp; Co.</span> is a leading Chartered Accountancy (CA) firm in Pune, Maharashtra, offering professional accounting, auditing, taxation, GST, corporate compliance, and financial advisory services to businesses across India.
            </p>
            <p>
              Established with a vision of delivering ethical, technology-driven, and client-focused financial solutions, our firm serves startups, SMEs, private limited companies, LLPs, multinational businesses, and individual professionals. Our philosophy, <span className="italic font-serif font-medium" style={{ color: '#2251ff' }}>“Always Moving Forward,”</span> reflects our commitment to helping businesses remain compliant, financially strong, and prepared for sustainable growth.
            </p>
            <p>
              With years of professional experience and a dedicated team of Chartered Accountants, tax consultants, auditors, and financial advisors, we combine deep regulatory expertise with modern digital tools to deliver reliable, efficient, and value-driven solutions.
            </p>
          </div>
        </div>
      </section>

      {/* 3. METHODOLOGY & SERVICES SUMMARY */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Title Stack */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#111827] leading-tight tracking-tight">
                Building Trust <br />
                <span className="block text-xl sm:text-2xl lg:text-3xl italic font-serif font-medium text-[#2251ff] mt-1">Through Professional Excellence.</span>
              </h2>
            </div>

            {/* Right Content Block & CTA */}
            <div className="lg:col-span-7 space-y-6 lg:pl-4">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                Businesses today require more than routine statutory filings. We combine deep regulatory expertise under ICAI standards with digital workflows to deliver comprehensive audit, tax, MCA compliance, and financial advisory services tailored to your organizational goals.
              </p>
              <div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#2251ff] hover:bg-[#1a3fd4] text-white text-sm font-semibold transition-all shadow-md hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
                >
                  Explore Our Services <ArrowRight size={16} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row — Far Left Aligned */}
        <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6 space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-[#111827] leading-tight tracking-tight">
              Why Businesses Choose <br />
              <span className="italic font-serif font-medium text-[#2251ff]">Rahul B. Kavale &amp; Co.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pb-1">
            <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
              Organizations partner with us because we provide more than compliance—we provide clarity.
            </p>
          </div>
        </div>

        {/* Horizontal Stack Card Layout — Title in Left Box */}
        <div className="space-y-4">
          {[
            {
              title: "Industry Expertise",
              desc: "Our professionals have experience serving businesses across manufacturing, healthcare, IT, construction, real estate, education, retail, logistics, hospitality, financial services, and professional services."
            },
            {
              title: "Technology-Driven Practice",
              desc: "We leverage cloud accounting, digital documentation, automated compliance workflows, analytics, and secure collaboration platforms to improve efficiency and transparency."
            },
            {
              title: "Personalized Advisory",
              desc: "Every client receives tailored financial strategies aligned with their business objectives rather than one-size-fits-all solutions."
            },
            {
              title: "Regulatory Excellence",
              desc: "We ensure complete compliance with Indian taxation laws, corporate regulations, accounting standards, and audit requirements while minimizing business risk."
            },
            {
              title: "Long-Term Partnership",
              desc: "Our objective is to become your trusted financial advisor throughout every stage of your business journey—from incorporation to expansion."
            },
            {
              title: "Proven Track Record",
              desc: "Decades of combined experience with a consistent record of successful outcomes for startups, SMEs, corporates, NRIs, and high-net-worth individuals across India."
            }
          ].map((item, idx) => (
            <article
              key={idx}
              className="group bg-white border-2 border-slate-900 rounded-none shadow-xs hover:border-[#2251ff] hover:shadow-md transition-all duration-300 flex flex-col md:flex-row items-stretch overflow-hidden"
            >
              {/* Left Title Box with Vertical Border Divider Line */}
              <div className="w-full md:w-72 lg:w-80 bg-white border-b-2 md:border-b-0 md:border-r-2 border-slate-900 group-hover:border-[#2251ff] group-hover:bg-[#2251ff] group-hover:text-white transition-all duration-300 flex items-center p-5 sm:p-6 font-sans font-bold text-base sm:text-lg text-slate-900 shrink-0">
                {item.title}
              </div>

              {/* Right Description Block */}
              <div className="p-5 sm:p-6 flex-1 flex items-center bg-white">
                <p className="text-xs sm:text-[14px] text-slate-600 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>

      {/* 5. CORE VALUES & CULTURE 2x3 ICON GRID */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row — Far Left Aligned */}
          <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#111827] leading-none tracking-tight">
                Our Core <br />
                <span className="italic font-serif font-medium text-[#2251ff]">Values &amp; Ethos.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pb-1">
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                Guided by strict professional ethics, client-first accountability, and technological innovation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Integrity & Ethics",
                desc: "We strictly adhere to ICAI independence guidelines, professional ethics, and total client confidentiality across all engagements."
              },
              {
                title: "Technological Innovation",
                desc: "We leverage digital audit workpapers, automated GSTR-2B reconciliations, and cloud accounting software to maximize accuracy."
              },
              {
                title: "Professional Excellence",
                desc: "Every audit and advisory report undergoes rigorous, multi-tier partner reviews to ensure high-accuracy statutory compliance."
              },
              {
                title: "Partnering Growth",
                desc: "We act as proactive financial partners, guiding startups and growing enterprises through valuations, funding, and capital scaling."
              },
              {
                title: "Client Partnership",
                desc: "We build long-term relationships through transparent communication, dedicated account leads, and clear responsiveness."
              },
              {
                title: "Regulatory Precision",
                desc: "Our team monitors evolving MCA, Income Tax, and GST notifications daily to protect your organization from penalty risks."
              }
            ].map((card, idx) => (
              <article
                key={idx}
                className="group relative overflow-hidden bg-white border border-slate-200/90 px-6 py-6 shadow-xs hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[180px]"
              >
                <div className="relative z-10 w-full">
                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#2251ff] tracking-tight leading-snug mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-normal w-full">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR HIGHLIGHTS — Connected Horizontal Pillar Layout */}
      <section className="py-20 bg-white border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row — Far Left Aligned */}
          <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#111827] leading-none tracking-tight">
                Our Key <br />
                <span className="italic font-serif font-medium text-[#2251ff]">Highlights.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pb-1">
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                End-to-end statutory assurance, bank audit experience, and technology-driven advisory.
              </p>
            </div>
          </div>

          {/* 5-Pillar Grid with Clean Minimalist Cards */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {[
                {
                  num: "01",
                  title: "Ethical Standards",
                  desc: "We strictly follow professional ethics, independence requirements, and quality standards established by ICAI.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  )
                },
                {
                  num: "02",
                  title: "Bank Audit Experience",
                  desc: "Empanelled with leading nationalized, cooperative, and private sector banks for statutory & specialized assignments.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    </svg>
                  )
                },
                {
                  num: "03",
                  title: "Digital Compliance",
                  desc: "We implement cloud-based accounting systems, automated compliance tracking, digital audits, and tech reporting.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                    </svg>
                  )
                },
                {
                  num: "04",
                  title: "End-to-End Services",
                  desc: "From business registration to taxation, audits, ROC compliance, and financial reporting under one roof.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                    </svg>
                  )
                },
                {
                  num: "05",
                  title: "Strategic Growth",
                  desc: "Assisting businesses in strengthening governance, improving financial performance, and scaling sustainably.",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                  )
                }
              ].map((item, idx) => (
                <article
                  key={idx}
                  className="group relative bg-white border border-slate-200 hover:border-[#2251ff] rounded-none p-5 sm:p-6 shadow-xs hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Title */}
                    <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 group-hover:text-[#2251ff] transition-colors tracking-tight leading-snug">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13.5px] font-normal text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR APPROACH */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

            {/* Left side: Heading */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#111827] leading-tight">
                Combining Professional Expertise <span className="italic font-serif font-medium text-[#2251ff]">with Technology.</span>
              </h2>
            </div>

            {/* Right side: Paragraphs */}
            <div className="lg:col-span-7 space-y-6 text-slate-600 text-sm sm:text-base leading-relaxed font-sans pt-2">
              <p>
                Our approach integrates traditional Chartered Accountancy expertise with modern business intelligence, automation, and digital compliance solutions.
              </p>
              <p>
                We believe financial advisory should be proactive rather than reactive. By understanding each client's business model, industry dynamics, operational challenges, and long-term objectives, we develop customized financial strategies that support informed decision-making and sustainable growth.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 7.5 OUR VISION — Exact Banner with Overlapping Dual Cyan Slash Lines */}
      <section className="w-full bg-[#f8fafc] border-y border-slate-200/80 my-12 overflow-hidden relative">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[190px]">

          {/* Left Angled Royal Blue Block — Opposite Slant (\) */}
          <div className="lg:col-span-6 bg-gradient-to-r from-[#2251ff] via-[#1c3ec9] to-[#0B1E36] text-white p-8 sm:p-10 lg:py-12 lg:pl-16 xl:pl-36 lg:pr-28 relative lg:[clip-path:polygon(0_0,100%_0,78%_100%,0_100%)] flex flex-col justify-center">
            <div className="space-y-3 max-w-lg relative z-10">
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-bold font-sans text-white leading-tight tracking-tight">
                To be a trusted partner <br />
                <span className="font-bold text-white">in </span>
                <span className="italic font-serif font-light text-blue-100">financial success.</span>
              </h2>
            </div>
          </div>

          {/* Right Description Text Block */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:py-10 lg:pr-12 xl:pr-28 text-slate-700 text-sm sm:text-base leading-relaxed font-sans flex flex-col justify-center bg-[#f8fafc]">
            <p className="font-normal text-slate-600 text-xs sm:text-[14.5px] leading-relaxed max-w-lg">
              To become one of India&apos;s most trusted Chartered Accountancy firms by delivering exceptional accounting, auditing, taxation, compliance, and advisory services through professional excellence, innovation, and ethical leadership.
            </p>
          </div>

        </div>
      </section>



      {/* 9. FAQ ACCORDION SECTION */}
      <section className="py-20 bg-white border-t border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <header className="mb-12 text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-primary-dark">
            Frequently Asked <span className="italic font-serif font-medium text-[#2251ff]">Questions.</span>
          </h2>
        </header>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-none overflow-hidden transition-all duration-300 bg-white shadow-sm hover:border-[#2251ff]/30"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-sans font-semibold text-sm sm:text-base text-primary-dark cursor-pointer transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`w-8 h-8 rounded-none bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 transition-all ${isOpen ? 'rotate-180 bg-blue-50 text-[#2251ff] border-blue-100' : 'text-slate-500'}`}>
                    <ChevronDown size={16} />
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[300px] border-t border-slate-50' : 'max-h-0'}`}
                >
                  <p className="p-6 text-slate-600 text-sm md:text-base leading-relaxed bg-slate-50/50">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </section>

      {/* 10. CLOSING PUNCH BANNER */}
      <section className="relative h-[480px] flex items-center justify-center text-center overflow-hidden">
        {/* Background video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            data-nosnippet
            preload="metadata"
            poster="/images/home/why-global.jpg"
            className="w-full h-full object-cover"
          >
            <source src="/video/home-banner.mp4" type="video/mp4" />
          </video>
          {/* Overlay dark scrim */}
          <div className="absolute inset-0 bg-primary-dark/75 backdrop-blur-[2px]" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif text-white tracking-tight leading-tight">
            Always <span className="italic font-serif font-medium text-[#2251ff]">Moving Forward.</span>
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base font-light leading-relaxed">
            Whether you&apos;re launching a startup, managing a growing business, expanding globally, or strengthening regulatory compliance, Rahul B. Kavale &amp; Co. is your trusted financial partner.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#2251ff] hover:bg-[#4d73ff] text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-[0_8px_25px_rgba(34,81,255,0.45)] hover:shadow-[0_8px_30px_rgba(34,81,255,0.7)] hover:-translate-y-0.5 cursor-pointer"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
