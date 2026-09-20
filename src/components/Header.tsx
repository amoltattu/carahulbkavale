'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ChevronRight, Award, Sparkles, Phone, ArrowRight, Scale, Mail, Building2, Users, Briefcase } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

const getServiceLink = (category: string, item: string) => {
  const cleanItem = item.trim();
  
  if (category === 'income-tax') {
    switch (cleanItem) {
      case 'Assessing Officer': return '/services/income-tax/assessing-officer';
      case 'CIT (A) – Commissioner of Income Tax (Appeals)': return '/services/income-tax/cit-appeals';
      case 'ITAT – Income Tax Appellate Tribunal': return '/services/income-tax/itat-appeals';
      case 'Survey': return '/services/income-tax/survey-assessment';
      case 'Search': return '/services/income-tax/search-assessment';
      case 'Seizure': return '/services/income-tax/seizure-assessment';
      case 'Individual Tax Planning': return '/services/income-tax/individual-tax-planning';
      case 'Corporate Tax Planning': return '/services/income-tax/corporate-tax-planning';
      case 'Firm / LLP Tax Planning': return '/services/income-tax/firm-llp-tax-planning';
      case 'Income Tax Return (ITR) Filing': return '/services/income-tax/itr-filing';
      case 'Income Tax Audit': return '/services/income-tax/income-tax-audit';
      case 'TDS / TCS Return Filing': return '/services/income-tax/tds-tcs-filing';
      case '12A Registration': return '/services/income-tax/12a-registration';
      case '80G Registration': return '/services/income-tax/80g-registration';
      case 'TAN Registration': return '/services/income-tax/tan-registration';
      case 'PAN Registration': return '/services/income-tax/pan-registration';
      case 'NRI Taxation': return '/services/income-tax/nri-taxation';
      case 'Statutory Audit': return '/services/income-tax/statutory-audit';
      case 'Stock Audit': return '/services/income-tax/stock-audit';
      case 'Bank Audit': return '/services/income-tax/bank-audit';
      case 'Co-operative Audit': return '/services/income-tax/cooperative-audit';
      case 'Trust Audit': return '/services/income-tax/trust-audit';
      default: return '/services/income-tax/assessments';
    }
  }

  if (category === 'gst-services') {
    switch (cleanItem) {
      case 'GST Registration': return '/services/gst-services/gst-registration';
      case 'GST Amendment': return '/services/gst-services/gst-amendment';
      case 'Regular Returns': return '/services/gst-services/regular-gst-returns';
      case 'Annual Return (GSTR-9)': return '/services/gst-services/annual-gst-return';
      case 'Final Return (GSTR-10)': return '/services/gst-services/final-gst-return';
      case 'Reconciliation (GSTR-9C)': return '/services/gst-services/gst-reconciliation-gstr-9c';
      case 'E-Way Bill Registration': return '/services/gst-services/eway-bill-registration';
      case 'E-Invoice Registration': return '/services/gst-services/e-invoice-registration';
      case 'State Tax Officer': return '/services/gst-services/state-tax-officer-representation';
      case 'Addl. / Dy. Commissioner': return '/services/gst-services/commissioner-representation';
      case 'GSTAT Appeals': return '/services/gst-services/gstat-appeals';
      case 'Regular Scrutiny': return '/services/gst-services/regular-gst-scrutiny';
      case 'GST Audit': return '/services/gst-services/gst-audit';
      case 'Investigation': return '/services/gst-services/gst-investigation';
      case 'Survey / Search': return '/services/gst-services/gst-survey-search';
      case 'GST Refund Application': return '/services/gst-services/gst-refund-application';
      case 'E-Way Bill Preparation': return '/services/gst-services/eway-bill-preparation';
      case 'E-Invoice Generation': return '/services/gst-services/e-invoice-generation';
      case 'Reconciliation': return '/services/gst-services/gst-ledger-reconciliation';
      default: return '/services/gst-services/registration-return';
    }
  }

  if (category === 'corporate-law') {
    switch (cleanItem) {
      case 'One Person Company (OPC)': return '/services/corporate-law/opc-registration';
      case 'Private Limited Company': return '/services/corporate-law/private-limited-incorporation';
      case 'Farmer Producer Company (FPC)': return '/services/corporate-law/fpc-registration';
      case 'Public Company': return '/services/corporate-law/public-company-incorporation';
      case 'Section 8 Company': return '/services/corporate-law/section-8-registration';
      case 'Limited Liability Partnership (LLP)': return '/services/corporate-law/llp-registration';
      case 'Partnership Registration': return '/services/corporate-law/partnership-registration';
      case 'Startup Registration': return '/services/corporate-law/startup-registration';
      case 'Darpan Registration': return '/services/corporate-law/darpan-registration';
      case 'CSR Certification': return '/services/corporate-law/csr-certification';
      case 'Trust Registration': return '/services/corporate-law/trust-registration';
      case 'DPT-03 Filing': return '/services/corporate-law/dpt-03-filing';
      case 'DIR-3 KYC': return '/services/corporate-law/dir-3-kyc';
      case 'Auditor Appointment & Resignation': return '/services/corporate-law/auditor-appointment-resignation';
      case 'Director Appointment & Resignation': return '/services/corporate-law/director-appointment-resignation';
      case 'Creation of Charge': return '/services/corporate-law/creation-of-charge';
      case 'Company Audit': return '/services/corporate-law/company-audit';
      case 'LLP Audit': return '/services/corporate-law/llp-audit';
      case 'Form-11 (LLP) Filing': return '/services/corporate-law/form-11-llp-filing';
      case 'Minutes Book': return '/services/corporate-law/minutes-book';
      case 'Board Resolution': return '/services/corporate-law/board-resolution';
      case "Shareholders' Resolution": return '/services/corporate-law/shareholders-resolution';
      case "Board of Directors' Report": return '/services/corporate-law/board-report';
      case 'Agreements': return '/services/corporate-law/agreements-drafting';
      case 'Trust Deed': return '/services/corporate-law/trust-deed-drafting';
      case 'AOP Deed': return '/services/corporate-law/aop-deed';
      case 'BOI Deed': return '/services/corporate-law/boi-deed';
      case 'HUF Deed': return '/services/corporate-law/huf-deed';
      case 'Change in Capital': return '/services/corporate-law/change-in-capital';
      case 'Change of Place of Business': return '/services/corporate-law/change-of-place';
      case 'Change of Name': return '/services/corporate-law/change-of-name';
      case 'Alteration of AOA': return '/services/corporate-law/alteration-of-aoa';
      case 'Alteration of MOA': return '/services/corporate-law/alteration-of-moa';
      case 'Trademark Registration': return '/services/corporate-law/trademark-registration';
      case 'Brand Name Registration': return '/services/corporate-law/brand-name-registration';
      case 'Logo Registration': return '/services/corporate-law/logo-registration';
      case 'Copyright Registration': return '/services/corporate-law/copyright-registration';
      case 'Patent Registration': return '/services/corporate-law/patent-registration';
      case 'Business Valuation': return '/services/corporate-law/business-valuation';
      case 'XBRL Filing & Compliance': return '/services/corporate-law/xbrl-filing';
      case 'Import-Export Code (IEC)': return '/services/corporate-law/iec-registration';
      case 'MSME & Udyam Registration': return '/services/corporate-law/msme-registration';
      case 'Shop Act Registration': return '/services/corporate-law/shop-act-registration';
      default: return '/services/corporate-law/incorporation';
    }
  }

  return '/services';
};

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState<'income-tax' | 'gst-services' | 'corporate-law'>('income-tax');

  const isDarkPage = true;


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    const handleConsultationOpen = () => {
      window.location.href = '/contact';
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('open-consultation', handleConsultationOpen);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('open-consultation', handleConsultationOpen);
    };
  }, []);

  const openConsultation = () => {
    window.dispatchEvent(new Event('open-consultation'));
    setMobileMenuOpen(false);
  };

  const navItems = [
    { name: 'Home', href: '/', contextLabel: 'Welcome' },
    { name: 'About', href: '/about-us', hasDropdown: true, contextLabel: 'The Firm' },
    { name: 'Services', href: '/services', hasDropdown: true, contextLabel: 'Practice' },
    { name: 'Blogs', href: '/blog', contextLabel: 'Insights' },
    { name: 'Careers', href: '/careers', contextLabel: 'Apply' },
    { name: 'FAQs', href: '/faqs', contextLabel: 'Help' },
  ];

  const serviceCategories = [
    {
      title: 'Audit & Assurance',
      desc: 'Statutory, Internal, Risk Assessment, and Due Diligence.',
      icon: Scale,
    },
    {
      title: 'Tax Advisory',
      desc: 'Direct & Indirect Tax, GST, International Tax, and Planning.',
      icon: Award,
    },
    {
      title: 'Business Advisory',
      desc: 'Startup Restructuring, CFO Services, and Capital Fundraising.',
      icon: Sparkles,
    },
  ];

  const showWhiteNavbar = isScrolled || isHovered || aboutMenuOpen || servicesMenuOpen;
  const isHeaderDarkTheme = isDarkPage && !showWhiteNavbar;
  const navbarHeight = 75; // px — fixed navbar height

  const closeAllMenus = () => {
    setAboutMenuOpen(false);
    setServicesMenuOpen(false);
  };

  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      closeAllMenus();
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const activeColor = isHeaderDarkTheme ? '#00a2ff' : '#2251ff';

  return (
    <>
      {/* Fixed Navbar + Mega Menu Wrapper */}
      <div
        onMouseLeave={handleMouseLeave}
        className="fixed top-0 left-0 right-0 z-[200] flex justify-between items-center animate-fade-in"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '76px',
          padding: '0 clamp(20px, 3.6vw, 56px)',
          fontFamily: 'var(--font-sans)',
          color: isHeaderDarkTheme ? '#ffffff' : '#111827',
          background: showWhiteNavbar ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
          backdropFilter: showWhiteNavbar ? 'blur(8px)' : 'none',
          WebkitBackdropFilter: showWhiteNavbar ? 'blur(8px)' : 'none',
          borderBottom: showWhiteNavbar
            ? '1px solid rgba(0, 0, 0, 0.06)'
            : (isHeaderDarkTheme ? '1px solid rgba(255, 255, 255, 0.15)' : 'none'),
          boxShadow: showWhiteNavbar ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
          transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease',
        }}
        onMouseEnter={handleMouseEnter}
      >
        {/* Single-line Logo — Neo-Grotesque Sans-Serif Style */}
        <a href="/" className="flex items-center select-none no-underline group shrink-0">
          <span 
            className="font-sans font-bold tracking-tight text-base sm:text-lg md:text-xl whitespace-nowrap"
            style={{ 
              fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              color: isHeaderDarkTheme ? '#ffffff' : '#2A55F6',
              letterSpacing: '-0.025em',
              transition: 'color 0.3s ease' 
            }}
          >
            Rahul B. Kavale &amp; Co.
          </span>
        </a>

        {/* Desktop Navigation — center column */}
        <nav
          role="navigation"
          aria-label="Main navigation"
          className="hidden lg:flex items-center h-full justify-center"
          style={{ gap: 'clamp(16px, 2.2vw, 36px)' }}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <div key={item.name} className="relative flex items-center h-full">
                {isActive && (
                  <span 
                    className="absolute top-[14px] left-0 text-[9px] font-bold uppercase tracking-[0.15em] animate-fade-in"
                    style={{ 
                      color: isHeaderDarkTheme ? 'rgba(255, 255, 255, 0.70)' : '#64748b',
                      transition: 'color 0.3s ease'
                    }}
                  >
                    {item.contextLabel}
                  </span>
                )}
                {item.hasDropdown ? (
                  <button
                    className={`nav-desktop-item flex items-center gap-1 h-full py-2 ${isActive ? 'active-link' : ''} ${((item.name === 'About' && aboutMenuOpen) || (item.name === 'Services' && servicesMenuOpen)) ? 'active' : ''}`}
                    onMouseEnter={() => {
                      handleMouseEnter();
                      if (item.name === 'About') {
                        setAboutMenuOpen(true);
                        setServicesMenuOpen(false);
                      } else if (item.name === 'Services') {
                        setServicesMenuOpen(true);
                        setAboutMenuOpen(false);
                      } else {
                        setAboutMenuOpen(false);
                        setServicesMenuOpen(false);
                      }
                    }}
                    onClick={() => {
                      if (item.name === 'About') {
                        setAboutMenuOpen(!aboutMenuOpen);
                        setServicesMenuOpen(false);
                      } else if (item.name === 'Services') {
                        setServicesMenuOpen(!servicesMenuOpen);
                        setAboutMenuOpen(false);
                      }
                    }}
                    style={{
                      fontSize: '13.5px',
                      fontWeight: isActive ? 600 : 550,
                      cursor: 'pointer',
                      border: 'none',
                      background: 'transparent',
                      transition: 'all 0.15s ease',
                      color: isActive ? activeColor : (isHeaderDarkTheme ? '#ffffff' : '#111827'),
                    }}
                  >
                    {item.name}
                    <ChevronDown size={12} style={{ transition: 'transform 0.2s', transform: ((item.name === 'About' && aboutMenuOpen) || (item.name === 'Services' && servicesMenuOpen)) ? 'rotate(180deg)' : 'none' }} />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className={`nav-desktop-item flex items-center h-full py-2 ${isActive ? 'active-link' : ''}`}
                    onMouseEnter={() => {
                      handleMouseEnter();
                      closeAllMenus();
                    }}
                    style={{
                      fontSize: '13.5px',
                      fontWeight: isActive ? 600 : 550,
                      textDecoration: 'none',
                      transition: 'all 0.15s ease',
                      color: isActive ? activeColor : (isHeaderDarkTheme ? '#ffffff' : '#111827'),
                    }}
                  >
                    {item.name}
                  </a>
                )}
                {isActive && (
                  <span 
                    className="absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300"
                    style={{ backgroundColor: activeColor }}
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Far Right: Contact Us + Hamburger Icon */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">

          <a
            href="/contact"
            className={`hidden sm:inline-block text-[13px] font-semibold px-[20px] py-1.5 rounded-full border-[1.5px] no-underline transition-all duration-200 ${
              isHeaderDarkTheme
                ? 'border-white text-white hover:bg-white hover:text-slate-900'
                : 'border-[#2251ff] text-[#2251ff] hover:bg-[#2251ff] hover:text-white'
            }`}
          >
            Contact Us
          </a>

          {/* Hamburger Menu Icon (Mobile Only) */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1 text-current hover:opacity-80 transition-opacity"
            style={{ color: isHeaderDarkTheme ? '#ffffff' : '#111827' }}
            aria-label="Open navigation menu"
          >
            <Menu size={20} strokeWidth={2.5} />
          </button>
        </div>

        <style>{`
          .nav-desktop-item:hover {
            color: ${isHeaderDarkTheme ? '#ffffff' : '#2251ff'} !important;
            opacity: 0.85 !important;
          }
        `}</style>



        {/* ─── ABOUT MEGA MENU ─────────────────────────────────────────── */}
        {aboutMenuOpen && (
          <div
            onMouseEnter={() => {
              handleMouseEnter();
              setAboutMenuOpen(true);
            }}
            className="hidden lg:block animate-mega-menu"
            style={{
              position: 'fixed',
              top: `${navbarHeight}px`,
              left: 0,
              right: 0,
              background: 'white',
              boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
              borderTop: '1px solid rgba(0,0,0,0.06)',
              zIndex: 199,
            }}
          >

            <div className="max-w-[1080px] mx-auto px-8 py-5 relative">

              <div className="grid grid-cols-3 gap-5">
                {[
                  {
                    href: "/about-us",
                    number: "01",
                    badge: "Who We Are",
                    title: "Our Culture & Professional Values",
                    desc: "Firm background, foundational ethics & ICAI compliance framework.",
                  },
                  {
                    href: "/about-us/leadership",
                    number: "02",
                    badge: "Our Leaders",
                    title: "Partners & Leadership Team",
                    desc: "Founding partner CA Rahul B. Kavale and senior leadership profile.",
                  },
                  {
                    href: "/about-us/client-spread",
                    number: "03",
                    badge: "Our Clients",
                    title: "Client Spread & Industry Sectors",
                    desc: "Corporate entities, mid-market enterprises & sector practice areas.",
                  }
                ].map((card, idx) => (
                  <a
                    key={idx}
                    href={card.href}
                    onClick={closeAllMenus}
                    className="group relative p-4 bg-slate-50 hover:bg-white rounded-xl border border-slate-200/90 hover:border-[#2251ff] hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#2251ff]">
                          {card.badge}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-[#2251ff] transition-colors">
                          {card.number}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#2251ff] transition-colors leading-snug">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-slate-200/60 flex items-center gap-1 text-[11px] font-semibold text-slate-400 group-hover:text-[#2251ff] transition-colors">
                      <span>Explore</span>
                      <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── SERVICES MEGA MENU ──────────────────────────────────────── */}
        {servicesMenuOpen && (
          <div
            onMouseEnter={() => {
              handleMouseEnter();
              setServicesMenuOpen(true);
            }}
            className="hidden lg:block animate-mega-menu"
            style={{
              position: 'fixed',
              top: `${navbarHeight}px`,
              left: 0,
              right: 0,
              background: 'white',
              boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
              borderTop: '1px solid rgba(0,0,0,0.07)',
              zIndex: 199,
            }}
          >
            {/* Tabs Selector Bar */}
            <div className="relative flex items-center bg-slate-50 border-b border-slate-100 px-12 py-3">
              <div className="flex gap-4 flex-1">
                {[
                  { key: 'income-tax', label: '01  Income Tax Practice' },
                  { key: 'gst-services', label: '02  GST Advisory' },
                  { key: 'corporate-law', label: '03  Corporate Law & Secretariat' }
                ].map(tab => (
                <a
                  key={tab.key}
                  href={`/services/${tab.key}`}
                  onMouseEnter={() => setActiveServiceTab(tab.key as any)}
                  onClick={() => closeAllMenus()}
                  className={`block font-serif text-xs md:text-sm font-semibold px-5 py-2 rounded-lg cursor-pointer transition-all ${
                    activeServiceTab === tab.key 
                      ? tab.key === 'income-tax'
                        ? 'bg-[#2A55F6] text-white shadow-md shadow-blue-500/10'
                        : 'bg-[#2251ff] text-white shadow-md shadow-blue-500/10'
                      : 'text-slate-600 hover:text-[#111827] hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </a>
              ))}
              </div>
              

            </div>

            {/* Compact Dynamic Columns */}
            <div className="max-w-[1280px] mx-auto px-12 py-2 min-h-0">
              
              {activeServiceTab === 'income-tax' && (
                <div className="grid grid-cols-4 gap-6 text-[12.5px]">
                  {/* Col 1 */}
                  <div className="space-y-1.5">
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">A. Assessments</p>
                      
                      <p className="text-[9.5px] font-bold text-[#2251ff] uppercase tracking-wide">1) Representation Before</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {[
                          'Assessing Officer',
                          'CIT (A) – Commissioner of Income Tax (Appeals)',
                          'ITAT – Income Tax Appellate Tribunal'
                        ].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                      
                      <p className="text-[9.5px] font-bold text-[#2251ff] mt-1 uppercase tracking-wide">2) Regular Assessment</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {['Survey', 'Search', 'Seizure'].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Col 2 */}
                  <div className="space-y-1.5">
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">B. Tax Planning</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {['Individual Tax Planning', 'Corporate Tax Planning', 'Firm / LLP Tax Planning'].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">C. Returns &amp; Audit</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {['Income Tax Return (ITR) Filing', 'Income Tax Audit', 'TDS / TCS Return Filing'].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Col 3 */}
                  <div className="space-y-1.5">
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">D. Registration</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {['12A Registration', '80G Registration', 'TAN Registration', 'PAN Registration'].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">E. International Taxes</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {['NRI Taxation'].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Col 4 */}
                  <div className="space-y-1.5">
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">F. Audit &amp; Assurance</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {['Statutory Audit', 'Stock Audit', 'Bank Audit', 'Co-operative Audit', 'Trust Audit'].map((item) => (
                          <a key={item} href={getServiceLink('income-tax', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeServiceTab === 'gst-services' && (
                <div className="grid grid-cols-4 gap-6 text-[12.5px]">
                  {/* Col 1 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">A. Registration &amp; Returns</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {[
                        'GST Registration',
                        'GST Amendment',
                        'Regular Returns',
                        'Annual Return (GSTR-9)',
                        'Final Return (GSTR-10)',
                        'Reconciliation (GSTR-9C)',
                        'E-Way Bill Registration',
                        'E-Invoice Registration'
                      ].map((item) => (
                        <a key={item} href={getServiceLink('gst-services', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>

                  {/* Col 2 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">B. Specialized Services</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {['Regular Scrutiny', 'GST Audit', 'Investigation', 'Survey / Search'].map((item) => (
                        <a key={item} href={getServiceLink('gst-services', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>

                  {/* Col 3 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">C. Representation</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {['State Tax Officer', 'Addl. / Dy. Commissioner', 'GSTAT Appeals'].map((item) => (
                        <a key={item} href={getServiceLink('gst-services', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>

                  {/* Col 4 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">D. Other Services</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {['GST Refund Application', 'E-Way Bill Preparation', 'E-Invoice Generation', 'Reconciliation'].map((item) => (
                        <a key={item} href={getServiceLink('gst-services', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeServiceTab === 'corporate-law' && (
                <div className="grid grid-cols-4 gap-6 text-[12.5px]">
                  {/* Col 1 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">I. Incorporation &amp; Reg.</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {[
                        'One Person Company (OPC)',
                        'Private Limited Company',
                        'Farmer Producer Company (FPC)',
                        'Public Company',
                        'Section 8 Company',
                        'Limited Liability Partnership (LLP)',
                        'Partnership Registration',
                        'Startup Registration',
                        'MSME & Udyam Registration',
                        'Import-Export Code (IEC)',
                        'Shop Act Registration',
                        'Darpan Registration',
                        'CSR Certification',
                        'Trust Registration'
                      ].map((item) => (
                        <a key={item} href={getServiceLink('corporate-law', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>

                  {/* Col 2 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">II. Annual Compliance</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {[
                        'XBRL Filing & Compliance',
                        'DPT-03 Filing',
                        'DIR-3 KYC',
                        'Auditor Appointment & Resignation',
                        'Director Appointment & Resignation',
                        'Creation of Charge',
                        'Company Audit',
                        'LLP Audit',
                        'Form-11 (LLP) Filing'
                      ].map((item) => (
                        <a key={item} href={getServiceLink('corporate-law', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>

                  {/* Col 3 */}
                  <div>
                    <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">III. Advisory &amp; Deeds</p>
                    <div className="pl-1.5 flex flex-col space-y-0">
                      {[
                        'Business Valuation',
                        'Minutes Book',
                        'Board Resolution',
                        "Shareholders' Resolution",
                        "Board of Directors' Report",
                        'Agreements',
                        'Trust Deed',
                        'AOP Deed',
                        'BOI Deed',
                        'HUF Deed'
                      ].map((item) => (
                        <a key={item} href={getServiceLink('corporate-law', item)} onClick={closeAllMenus}
                          className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                        >{item}</a>
                      ))}
                    </div>
                  </div>

                  {/* Col 4 */}
                  <div className="space-y-1.5">
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">IV. Amendments</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {[
                          'Change in Capital',
                          'Change of Place of Business',
                          'Change of Name',
                          'Alteration of AOA',
                          'Alteration of MOA'
                        ].map((item) => (
                          <a key={item} href={getServiceLink('corporate-law', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10.5px] font-bold text-[#111827] uppercase tracking-wider mb-0.5 pb-0 border-b border-slate-100">V. Trademark Services</p>
                      <div className="pl-1.5 flex flex-col space-y-0">
                        {[
                          'Trademark Registration',
                          'Brand Name Registration',
                          'Logo Registration',
                          'Copyright Registration',
                          'Patent Registration'
                        ].map((item) => (
                          <a key={item} href={getServiceLink('corporate-law', item)} onClick={closeAllMenus}
                            className="block text-[12.5px] text-[#475569] hover:text-[#2251ff] transition-all min-h-0 py-0.5 leading-snug"
                          >{item}</a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>{/* end fixed header + mega menu wrapper */}

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-[350] lg:hidden flex" role="dialog" aria-modal="true" aria-label="Navigation menu">
          {/* Dark Backdrop with Blur */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Sheet */}
          <div className="relative ml-auto w-[85vw] max-w-[340px] bg-white flex flex-col justify-between h-full py-6 px-6 z-10 shadow-2xl overflow-y-auto">
            <div>
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                <a href="/" onClick={() => setMobileMenuOpen(false)} className="select-none no-underline">
                  <span className="font-serif font-bold text-lg text-[#0B1E36] tracking-tight block leading-tight">
                    Rahul B. Kavale &amp; Co.
                  </span>
                </a>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer rounded-lg hover:bg-slate-50"
                  aria-label="Close navigation menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links (Bespoke Editorial List with hairline dividers) */}
              <nav className="divide-y divide-slate-100">
                {navItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-3.5 transition-colors ${
                        isActive
                          ? 'text-[#2251ff] font-bold'
                          : 'text-slate-800 hover:text-[#2251ff] font-medium'
                      }`}
                    >
                      <span className="text-[15px] tracking-tight">{item.name}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Bottom Actions: Elegant Firm Contact Footer */}
            <div className="mt-8 pt-5 border-t border-slate-200/80 space-y-3.5 pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Pune Office
                  </span>
                  <a
                    href="tel:+917021349102"
                    className="text-sm font-bold text-[#0B1E36] hover:text-[#2251ff] transition-colors flex items-center gap-1.5"
                  >
                    <Phone size={13} className="text-[#2251ff]" />
                    <span>+91 70213 49102</span>
                  </a>
                </div>
              </div>

              <a
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center border-2 border-[#2251ff] text-[#2251ff] hover:bg-blue-50/60 font-semibold text-sm py-2.5 px-6 rounded-full transition-all cursor-pointer"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
