'use client';

import React, { useState } from 'react';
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
  GlassWater,
  UtensilsCrossed,
  Scissors,
  Ship,
  Home,
} from 'lucide-react';

const categories = [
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

export default function ClientSegmentCards() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const toggleSegment = (idx: number) => {
    setActiveIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {categories.map((item, idx) => {
        const Icon = item.icon;
        const isExpanded = activeIdx === idx;

        return (
          <div
            key={idx}
            onClick={() => toggleSegment(idx)}
            className={`bg-[#f8fafc] p-5 rounded-none border hover:border-[#2251ff] hover:bg-white shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group flex flex-col justify-between min-h-[160px] cursor-pointer ${
              isExpanded ? 'border-[#2251ff] bg-white ring-1 ring-[#2251ff]' : 'border-slate-300'
            }`}
          >
            {/* Watermark Icon */}
            <div className="absolute right-[-10px] bottom-[-10px] text-slate-200/60 group-hover:text-[#2251ff]/15 transition-colors duration-300 pointer-events-none z-0">
              <Icon size={96} strokeWidth={1.2} />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full w-full">
              <div className="flex justify-between items-start gap-2">
                <h3 className="font-bold text-sm text-slate-900 mb-1.5 leading-snug">{item.title}</h3>
                <span className="sm:hidden text-[9px] font-bold text-[#2251ff] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 shrink-0">
                  {isExpanded ? 'Scope' : 'Tap'}
                </span>
              </div>

              <p className={`text-slate-500 text-[11px] sm:text-xs leading-relaxed font-light mt-2 transition-all ${
                isExpanded ? 'hidden' : 'group-hover:hidden'
              }`}>
                {item.desc}
              </p>

              {/* Scope Revealed on Hover OR Tap/Click on Mobile */}
              <div className={`${
                isExpanded ? 'block' : 'hidden group-hover:block'
              } text-slate-700 text-[11px] mt-2 pt-2 border-t border-blue-100 font-medium animate-fade-in`}>
                <span className="text-[#2251ff] font-semibold block text-[10px] uppercase tracking-wider mb-0.5">Key Scope:</span>
                {item.scope}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
