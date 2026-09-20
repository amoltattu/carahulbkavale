import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import SchemaMarkup from '@/components/SchemaMarkup';

export const metadata = {
  title: 'Related Links | Rahul B. Kavale & Co.',
  description: 'Quick access directory of official Indian government portals, tax departments, ICAI bodies, regulators, and international accounting organizations.',
  alternates: {
    canonical: 'https://www.rahulbkavaleandco.com/related-links',
  },
};

const LEFT_COLUMN = [
  {
    title: 'National Portal of India & Ministries',
    links: [
      { label: 'http://india.gov.in', url: 'http://india.gov.in/' },
      { label: 'Ministry of Finance (FinMin)', url: 'https://finmin.nic.in/' },
      { label: 'Ministry of Corporate Affairs (MCA V3)', url: 'https://www.mca.gov.in/' },
      { label: 'Ministry of MSME', url: 'https://msme.gov.in/' },
    ],
  },
  {
    title: 'Related to Chartered Accountants',
    links: [
      { label: 'Institute of Chartered Accountants of India (ICAI)', url: 'https://www.icai.org/' },
      { label: 'Western India Regional Council (WIRC)', url: 'https://wirc-icai.org/' },
      { label: 'Pune Branch of WIRC of ICAI', url: 'https://www.puneicai.org/' },
    ],
  },
  {
    title: 'Financial & Capital Market Regulators',
    links: [
      { label: 'Reserve Bank of India (RBI)', url: 'https://www.rbi.org.in/' },
      { label: 'Securities and Exchange Board of India (SEBI)', url: 'https://www.sebi.gov.in/' },
      { label: 'Insolvency and Bankruptcy Board of India (IBBI)', url: 'https://ibbi.gov.in/' },
    ],
  },
  {
    title: 'Trade, Customs & DGFT Portals',
    links: [
      { label: 'Directorate General of Foreign Trade (DGFT)', url: 'https://www.dgft.gov.in/' },
      { label: 'ICEGATE (Indian Customs EDI Gateway)', url: 'https://www.icegate.gov.in/' },
      { label: 'Department for Promotion of Industry & Internal Trade (DPIIT)', url: 'https://dpiit.gov.in/' },
    ],
  },
];

const RIGHT_COLUMN = [
  {
    title: 'Direct & Indirect Tax Departments',
    links: [
      { label: 'Income Tax Department of India', url: 'https://www.incometaxindia.gov.in/' },
      { label: 'Income Tax e-Filing Portal 2.0', url: 'https://www.incometax.gov.in/iec/foportal/' },
      { label: 'TRACES Portal (TDS CPC)', url: 'https://www.tdscpc.gov.in/' },
      { label: 'Protean TIN-NSDL (PAN & TAN Services)', url: 'https://www.tin-nsdl.com/' },
      { label: 'Goods & Services Tax (GST) Portal', url: 'https://www.gst.gov.in/' },
      { label: 'Central Board of Indirect Taxes & Customs (CBIC)', url: 'https://www.cbic.gov.in/' },
      { label: 'Maharashtra Goods & Services Tax (MahaGST)', url: 'https://www.mahagst.gov.in/' },
    ],
  },
  {
    title: 'Labor, Social Security & Business Portals',
    links: [
      { label: 'Employees\' Provident Fund Organisation (EPFO)', url: 'https://www.epfindia.gov.in/' },
      { label: 'Employees\' State Insurance Corporation (ESIC)', url: 'https://www.esic.gov.in/' },
      { label: 'Udyam MSME Registration Portal', url: 'https://udyamregistration.gov.in/' },
      { label: 'Maharashtra Aaple Sarkar (Shop Act & Gumasta)', url: 'https://aaplesarkar.mahaonline.gov.in/' },
    ],
  },
  {
    title: 'International Standards & Other Bodies',
    links: [
      { label: 'IFRS Foundation (International Financial Reporting Standards)', url: 'https://www.ifrs.org/' },
      { label: 'Bank for International Settlements (BIS)', url: 'https://www.bis.org/' },
    ],
  },
  {
    title: 'Workplace & Directory Profiles',
    links: [
      { label: 'Justdial Verified Profile — Prabhat Road (5.0 ★)', url: 'https://www.justdial.com/Pune/Rahul-B-Kavale-Co-Prabhat-Road/020PXX20-XX20-240405141304-U4K4_BZDET' },
      { label: 'Google Business Profile & Map Location', url: 'https://www.google.com/maps/place/Rahul+B+Kavale+%26+Co/@18.513815,73.8366934,17z/data=!4m6!3m5!1s0x3bc2bf313837253d:0x9aa4490dc1ef018e!8m2!3d18.513816!4d73.8366811!16s%2Fg%2F11sbpx0311' },
      { label: 'AmbitionBox Firm Overview & Culture', url: 'https://www.ambitionbox.com/overview/rahul-b-kavale-and-co-overview' },
      { label: 'AmbitionBox Verified Employee Reviews (4.0 ★)', url: 'https://www.ambitionbox.com/reviews/rahul-b-kavale-and-co-reviews' },
      { label: 'Official YouTube Channel (@rahulkavale117)', url: 'https://www.youtube.com/@rahulkavale117' },
    ],
  },
];

export default function RelatedLinksPage() {
  return (
    <>
      <SchemaMarkup
        type="BreadcrumbList"
        data={[
          { name: "Home", item: "https://www.rahulbkavaleandco.com" },
          { name: "Related Links", item: "https://www.rahulbkavaleandco.com/related-links" },
        ]}
      />

      <div className="bg-[#ffffff] min-h-screen font-sans pb-20">
        
        {/* ── HERO HEADER BANNER (Signature Royal Navy Tint) ── */}
        <section className="relative bg-[#0B1E36] text-white pt-28 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-12 overflow-hidden min-h-[340px] sm:min-h-[380px] flex items-center">
          
          {/* Corporate Office Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/home/why-global.jpg"
              alt="Related Links & Regulatory Portals"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-85"
            />
            {/* Vibrant Royal Blue -> Ink Navy Gradient Scrim matching screenshot */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#143ea0]/92 via-[#0f2f79]/88 to-[#071638]/92 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e2c70]/40 via-transparent to-[#071638]/60" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Headline */}
              <div className="lg:col-span-7 space-y-1">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
                  <span className="block font-sans font-bold text-white">Official Portals &amp;</span>
                  <em className="block font-serif italic text-blue-100 font-normal mt-1">regulatory directory.</em>
                </h1>
              </div>

              {/* Right Subheading Paragraph */}
              <div className="lg:col-span-5 border-l-0 lg:border-l border-white/20 pl-0 lg:pl-8">
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
                  Quick access to verified <strong className="font-semibold text-white">Indian government portals</strong>, income tax e-filing servers, GST scrutiny boards, ICAI regional councils, and international reporting bodies.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ── BREADCRUMB BAR BELOW HERO ── */}
        <div className="bg-white border-b border-slate-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Breadcrumb items={[{ label: 'Related Links' }]} plain />
          </div>
        </div>

        {/* ── 2-COLUMN MATCHING EXACT REFERENCE IMAGE ── */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-start">
            
            {/* Left Column Stack */}
            <div className="space-y-6 sm:space-y-7">
              {LEFT_COLUMN.map((card) => (
                <div key={card.title} className="bg-[#f4f4f6] p-5 sm:p-6 rounded-none">
                  <h2 className="font-sans font-bold text-[#000000] text-[15px] sm:text-base mb-3 tracking-normal">
                    {card.title}
                  </h2>
                  <div className="divide-y divide-[#e5e5e7]">
                    {card.links.map((link) => (
                      <div key={link.label} className="py-2 first:pt-0 last:pb-0">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-xs sm:text-[13.5px] font-normal text-[#444444] hover:text-[#2251ff] transition-colors group cursor-pointer"
                        >
                          <span className="text-[#666666] font-normal mr-2 text-[13px]">›</span>
                          <span>{link.label}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column Stack */}
            <div className="space-y-6 sm:space-y-7">
              {RIGHT_COLUMN.map((card) => (
                <div key={card.title} className="bg-[#f4f4f6] p-5 sm:p-6 rounded-none">
                  <h2 className="font-sans font-bold text-[#000000] text-[15px] sm:text-base mb-3 tracking-normal">
                    {card.title}
                  </h2>
                  <div className="divide-y divide-[#e5e5e7]">
                    {card.links.map((link) => (
                      <div key={link.label} className="py-2 first:pt-0 last:pb-0">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-xs sm:text-[13.5px] font-normal text-[#444444] hover:text-[#2251ff] transition-colors group cursor-pointer"
                        >
                          <span className="text-[#666666] font-normal mr-2 text-[13px]">›</span>
                          <span>{link.label}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Bottom Help Banner (Matching Reference CTA Design) */}
          <div className="mt-14 relative bg-[#07162c] text-white p-8 sm:p-10 rounded-none flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl overflow-hidden">
            {/* Ambient right blue glow */}
            <div className="absolute right-0 top-0 bottom-0 w-96 bg-gradient-to-l from-[#2251ff]/30 to-transparent pointer-events-none" />
            
            <div className="space-y-2 text-center md:text-left relative z-10">
              <h3 className="font-sans font-extrabold text-white text-sm sm:text-base tracking-wider uppercase">
                Need Advisory or Representation before Regulatory Bodies?
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl font-normal leading-relaxed">
                Our practice offers expert departmental representation, scrutiny defense, and statutory filings.
              </p>
            </div>

            <div className="flex items-center gap-3 relative z-10 shrink-0 flex-wrap justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-[#0B1E36] font-bold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
              >
                <span>Contact Our Office</span>
                <span className="text-sm">→</span>
              </Link>
              <a
                href="https://www.google.com/maps/place/Rahul+B+Kavale+%26+Co/@18.513815,73.8366934,17z/data=!4m6!3m5!1s0x3bc2bf313837253d:0x9aa4490dc1ef018e!8m2!3d18.513816!4d73.8366811!16s%2Fg%2F11sbpx0311"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2251ff] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
              >
                <span>Get Directions</span>
                <span className="text-sm">→</span>
              </a>
            </div>
          </div>

        </main>
      </div>
    </>
  );
}
