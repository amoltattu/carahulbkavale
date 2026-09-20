import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumb from '@/components/Breadcrumb';
import ClientSegmentCards from '@/components/ClientSegmentCards';
import { buildMetadata } from '@/lib/seo';
import {
  Building2,
  Rocket,
  Users,
  Landmark,
  Factory,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Handshake,
  UserSquare2,
  Sprout,
  Check,
  GlassWater,
  UtensilsCrossed,
  Scissors,
  Ship,
  Home,
  TrendingUp,
  ShieldCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  FileCheck
} from 'lucide-react';

export const metadata: Metadata = buildMetadata({
  title: 'Client Spread & Sectors | Rahul B. Kavale & Co.',
  description:
    'Explore the diverse client portfolio and sectors served by Rahul B. Kavale & Co. in Pune, from startups to corporates and agro-businesses.',
  path: '/about-us/client-spread',
});

export default function ClientSpreadPage() {
  const clientCategories = [
    {
      title: 'Corporate Enterprises',
      desc: 'Supporting established companies with statutory audit, corporate taxation, compliance, risk management, and financial advisory services.',
      scope: 'Statutory audit, corporate tax, ROC compliance, risk management',
      icon: Building2
    },
    {
      title: 'Startups & Founders',
      desc: 'Helping startups from incorporation to fundraising valuations, capital structuring, financial planning, GST, and ROC compliance.',
      scope: 'Incorporation, valuation decks, DPIIT registration, seed funding advisory',
      icon: Rocket
    },
    {
      title: 'Family-Owned Businesses',
      desc: 'Assisting family-led enterprises with succession planning, tax optimization, corporate restructuring, and long-term financial management.',
      scope: 'Succession planning, tax optimization, corporate restructuring',
      icon: Users
    },
    {
      title: 'Manufacturing Units',
      desc: 'Helping manufacturers optimize costing, inventory controls, asset depreciation, indirect taxation, and statutory compliance.',
      scope: 'Costing, ITC optimization, inventory valuation, GST audits',
      icon: Factory
    },
    {
      title: 'Retail & Wholesale Traders',
      desc: 'Bookkeeping, GST filing, inventory tracking, business scheme accounting, and cash flow management to optimize trade margins.',
      scope: 'GSTR-1/3B, stock tracking, trade margin analysis, turn-over audits',
      icon: ShoppingBag
    },
    {
      title: 'Dairy Farms & Milk Cooperatives',
      desc: 'Assisting dairy cooperatives and collection centers with daily volume bookkeeping, payouts, tax exemptions, and cooperative society audits.',
      scope: 'Volume bookkeeping, payouts, tax exemptions, cooperative society audits',
      icon: GlassWater
    },
    {
      title: 'Farmer Producer Organizations (FPOs)',
      desc: 'Guiding agricultural producer companies through compliance, government subsidies, corporate tax benefits, and NABARD funding audits.',
      scope: 'Subsidies compliance, NABARD funding audits, corporate tax benefits',
      icon: Sprout
    },
    {
      title: 'Food Processing Companies',
      desc: 'Optimizing supply chain accounting, input tax credits (ITC), wastage calculations, and regulatory tax compliance.',
      scope: 'Supply chain GST, wastage calculations, inverted duty refunds',
      icon: UtensilsCrossed
    },
    {
      title: 'Textile & Garment Businesses',
      desc: 'Providing job work GST reconciliation, inventory valuation, cost reduction audits, and working capital finance advisory.',
      scope: 'Job work GST reconciliation, inventory valuation, working capital support',
      icon: Scissors
    },
    {
      title: 'Import & Export Companies',
      desc: 'FEMA guidelines compliance, GST refund on export of goods/services, Letter of Undertaking (LUT) filings, and customs documentation.',
      scope: 'FEMA rules, export GST refunds, LUT filings, customs compliance',
      icon: Ship
    },
    {
      title: 'Co-operative Housing Societies',
      desc: 'Delivering annual audits, member maintenance billing structures, tax planning, and compliance with Cooperative Societies Act guidelines.',
      scope: 'Annual audits, maintenance billing structures, Co-op Societies Act compliance',
      icon: Home
    },
    {
      title: 'Banking & Financial Institutions',
      desc: 'Delivering statutory audits, internal audits, concurrent audits, risk assessments, and regulatory compliance advisory.',
      scope: 'Concurrent audits, statutory bank audits, NPA reviews, risk assessment',
      icon: Landmark
    },
    {
      title: 'Healthcare Organizations',
      desc: 'Supporting hospitals, clinics, diagnostic centers, and healthcare professionals with financial compliance and tax filing.',
      scope: 'Hospital accounting, doctor TDS compliance, asset depreciation, tax filings',
      icon: Stethoscope
    },
    {
      title: 'Educational Institutions',
      desc: 'Providing statutory audits, accounting, trust compliances, and financial advisory for schools, colleges, and educational trusts.',
      scope: 'School/college statutory audit, fee structure compliance, trust filings',
      icon: GraduationCap
    },
    {
      title: 'Trusts & NGOs',
      desc: 'Assisting charitable organizations with 12A/80G registrations, audits, trust compliances, CSR reporting, and governance advisory.',
      scope: '12A & 80G registration, FCRA guidelines, CSR audit, annual return',
      icon: Handshake
    },
    {
      title: 'Individual Professionals & HNIs',
      desc: 'Serving doctors, architects, consultants, lawyers, and HNIs with tax planning, income tax returns, wealth management, and compliance.',
      scope: 'HNI wealth tax planning, Form 10IE choices, capital gains optimization',
      icon: UserSquare2
    }
  ];

  const staticIndustriesList = [
    { title: 'Manufacturing', tag: 'Industrial' },
    { title: 'Information Technology (IT & Software)', tag: 'Tech' },
    { title: 'Banking & Financial Services', tag: 'BFSI' },
    { title: 'Startups & Venture Backed', tag: 'Growth' },
    { title: 'MSMEs & Family Enterprises', tag: 'Corporate' },
    { title: 'Retail & E-Commerce', tag: 'Commerce' },
    { title: 'Wholesale & Distribution', tag: 'Trade' },
    { title: 'Food Processing & Agribusiness', tag: 'Agro' },
    { title: 'Textile & Garment Manufacturing', tag: 'Textile' },
    { title: 'Dairy Cooperatives & Collection', tag: 'Dairy' },
    { title: 'Import & Export Businesses', tag: 'FEMA' },
    { title: 'Co-operative Housing Societies', tag: 'Co-op' },
    { title: 'Construction & Infrastructure', tag: 'Infra' },
    { title: 'Real Estate & Property', tag: 'RERA' },
    { title: 'Healthcare & Hospitals', tag: 'Health' },
    { title: 'Educational Institutions & Trusts', tag: 'Edu' },
    { title: 'Hospitality & Tourism', tag: 'Service' },
    { title: 'Logistics & Supply Chain', tag: 'Logistics' },
    { title: 'Pharmaceuticals & Life Sciences', tag: 'Pharma' },
    { title: 'Engineering & Heavy Machinery', tag: 'Engg' },
    { title: 'Renewable Energy & Power', tag: 'Energy' },
    { title: 'Professional Services', tag: 'HNIs' },
    { title: 'Charitable Trusts & NGOs', tag: 'Non-Profit' },
    { title: 'Automotive & Ancillaries', tag: 'Auto' }
  ];

  const impactSnapshots = [
    {
      title: "Manufacturing Unit ITC Unlock",
      metric: "₹45 Lakhs Saved",
      desc: "Restructured indirect tax compliance and GSTR-2B reconciliations for a Pune-based manufacturing unit, unlocking ₹45 Lakhs in previously blocked Input Tax Credit."
    },
    {
      title: "Series-A Startup FDI Compliance",
      metric: "FEMA Cleared",
      desc: "Managed capital structuring, DPIIT startup tax exemptions, and overseas FDI filing compliance for an emerging SaaS technology startup during Series-A valuation."
    },
    {
      title: "Dairy Cooperative Audit",
      metric: "100% Tax Exempt",
      desc: "Streamlined daily volume bookkeeping, member payout systems, and cooperative society audits for a regional dairy union with 50+ collection centers."
    }
  ];

  const stats = [
    { label: 'Years of Practice', value: '8+' },
    { label: 'Core Practice Hubs', value: '3' },
    { label: 'Offices in Pune', value: '2' },
    { label: 'Key Industry Sectors', value: '10+' },
    { label: 'Qualified Team Members', value: '15+' },
    { label: 'ICAI Compliance', value: '100%' }
  ];

  const whyChooseUs = [
    'Industry-specific expertise',
    'Personalized advisory',
    'Timely compliance and reporting',
    'Transparent communication',
    'Technology-driven processes',
    'Dedicated relationship managers',
    'Ethical and confidential practices',
    'End-to-end financial support'
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen text-slate-800 font-sans">
      {/* Banner (With Generated Background & Ambient Glows) */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-center pt-28 sm:pt-32 pb-16 px-6 overflow-hidden bg-[#0B1E36] text-white border-b border-white/15">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/client-spread-hero-bg.png"
            alt="Client Spread"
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
                Client <span className="italic font-normal text-white">Spread</span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>Who We Are</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about-us/leadership"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#2251ff] hover:bg-[#1a3fd4] text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#2251ff]/25 hover:-translate-y-0.5 group cursor-pointer"
                >
                  <span>Leadership</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                Helping businesses, entrepreneurs, and professional organizations navigate <span className="font-semibold text-white">critical finance, taxation, and compliance landscapes.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb Section */}
      <div className="bg-[#f0f4f8] border-b border-slate-200/50">
        <Breadcrumb items={[{ label: 'About Us', href: '/about-us' }, { label: 'Client Spread' }]} />
      </div>

      {/* Trusted by Businesses Intro Section */}
      <section className="py-16 bg-[#f0f4f8] border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-serif leading-tight">
                Trusted by Businesses <br />
                <span className="italic font-serif font-medium text-[#2251ff]">Across Pune.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 lg:pl-4">
              <p className="text-slate-600 leading-relaxed text-sm md:text-base font-normal">
                For years, Rahul B. Kavale &amp; Co. has been assisting organizations of all structures and sectors with statutory audits, financial planning, taxation compliance, and strategic advisory. Our diverse portfolio demonstrates our capability to customize solutions for both traditional enterprises and digital-first startups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Client Segments Section */}
      <section className="py-20 bg-white border-t border-slate-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row — Far Left Aligned 2-Column Grid */}
          <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-[#111827] leading-tight tracking-tight">
                How We Partner <br />
                <span className="italic font-serif font-medium text-[#2251ff]">Engagement Models.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                We structure client relationships based on organization type and governance scale. Hover or tap any card to view specialized practice scope &amp; deliverables.
              </p>
            </div>
          </div>

          <ClientSegmentCards />
        </div>
      </section>



      {/* Industries We Serve (HoneyComb Hexagonal Grid Design — Full Screen Width Edge-to-Edge) */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200/60 overflow-hidden relative">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Row — Far Left Aligned 2-Column Grid */}
          <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#111827] leading-tight tracking-tight">
                Industries <span className="italic font-serif font-medium text-[#2251ff]">We Serve.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                While engagement models define our client relationship structure, our practice maintains specialized domain expertise across 24 core industry verticals in India.
              </p>
            </div>
          </div>
        </div>

          {/* Rectangular Industry Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {staticIndustriesList.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-none border border-slate-300 hover:border-[#2251ff] hover:bg-[#2251ff] shadow-xs hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[140px]"
              >
                <div>
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#2251ff] group-hover:text-cyan-200 block mb-2 transition-colors">
                    {item.tag}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-white leading-snug transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="w-6 h-[2px] bg-[#2251ff] group-hover:bg-white transition-colors mt-4" />
              </div>
            ))}
          </div>
      </section>

      {/* Core Competencies (Why Clients Choose Us) */}
      <section className="py-20 bg-white border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row — Far Left Aligned 2-Column Grid */}
          <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#111827] leading-tight tracking-tight">
                Why Clients <span className="italic font-serif font-medium text-[#2251ff]">Choose Us.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                We stand apart through personalized relationships, deep domain expertise, and proactive regulatory support.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] p-5 rounded-none border border-slate-300 hover:border-[#2251ff] hover:bg-white shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[90px] group"
              >
                <span className="text-slate-900 text-sm font-semibold font-serif leading-snug">{item}</span>
                <div className="w-6 h-[2px] bg-[#2251ff] transition-colors mt-3" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
