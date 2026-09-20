'use client';

import React, { useState } from 'react';
import { Calendar, Clock, Bell, CheckCircle2, AlertTriangle, ArrowRight, ShieldAlert, Smartphone } from 'lucide-react';
import { ShineBorder } from '@/components/ui/ShineBorder';

interface DueDateItem {
  id: string;
  form: string;
  category: 'GST' | 'Direct Tax' | 'MCA' | 'Payroll';
  dayOfMonth: number;
  frequency: string;
  description: string;
  consequence: string;
}

const DUE_DATES: DueDateItem[] = [
  {
    id: 'gstr1',
    form: 'GSTR-1',
    category: 'GST',
    dayOfMonth: 11,
    frequency: 'Monthly',
    description: 'Outward Supplies Statement for Regular Taxpayers',
    consequence: 'Late fee ₹50/day + recipient credit block'
  },
  {
    id: 'gstr3b',
    form: 'GSTR-3B',
    category: 'GST',
    dayOfMonth: 20,
    frequency: 'Monthly',
    description: 'Monthly Summary Return & Net Tax Payment',
    consequence: '18% p.a. interest + ₹50/day late fee'
  },
  {
    id: 'tds-deposit',
    form: 'TDS Deposit',
    category: 'Direct Tax',
    dayOfMonth: 7,
    frequency: 'Monthly',
    description: 'Deposit of Tax Deducted at Source for preceding month',
    consequence: '1.5% per month interest on tax deducted'
  },
  {
    id: 'adv-tax',
    form: 'Advance Tax Q2',
    category: 'Direct Tax',
    dayOfMonth: 15,
    frequency: 'Quarterly',
    description: 'Payment of 2nd Installment (45%) of estimated tax',
    consequence: 'Section 234B/234C interest penalties'
  },
  {
    id: 'dir3-kyc',
    form: 'DIR-3 KYC',
    category: 'MCA',
    dayOfMonth: 30,
    frequency: 'Annual',
    description: 'Annual KYC Verification for all Company Directors',
    consequence: 'Fixed mandatory penalty of ₹5,000'
  },
  {
    id: 'aoc4',
    form: 'Form AOC-4',
    category: 'MCA',
    dayOfMonth: 29,
    frequency: 'Annual',
    description: 'Filing Financial Statements with Registrar of Companies',
    consequence: '₹100/day penalty on company & directors'
  }
];

export default function ComplianceCountdown() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Helper to calculate days remaining dynamically relative to current day of month
  const getDaysLeft = (dayOfMonth: number) => {
    const today = new Date();
    const currentDay = today.getDate();
    let diff = dayOfMonth - currentDay;
    if (diff < 0) {
      // If date passed this month, show days until next month's due date
      const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
      diff = daysInMonth - currentDay + dayOfMonth;
    }
    return diff;
  };

  const categories = ['All', 'GST', 'Direct Tax', 'MCA'];

  const filteredItems = activeTab === 'All'
    ? DUE_DATES
    : DUE_DATES.filter(item => item.category === activeTab);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailOrPhone.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmailOrPhone('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <section id="compliance-calendar" className="py-20 md:py-28 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold uppercase tracking-wider text-[#2251ff]">
              <Calendar size={14} /> Live Compliance Watch
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-900 mt-3 tracking-tight">
              Statutory Due-Date Calendar
            </h2>
            <p className="text-slate-600 text-base md:text-lg mt-3 max-w-2xl leading-relaxed">
              Never miss a filing deadline. Track real-time statutory due dates for GST, Income Tax, and MCA returns with automated countdown alerts.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex border border-slate-200 bg-white p-1 rounded-xl gap-1 shrink-0 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === cat
                    ? 'bg-[#2251ff] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Due Dates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredItems.map((item) => {
            const daysLeft = getDaysLeft(item.dayOfMonth);
            const isUrgent = daysLeft <= 5;

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs hover:shadow-xl hover:border-[#2251ff] transition-all duration-300 flex flex-col justify-between group border-t-4 border-t-[#2251ff] relative overflow-hidden"
              >
                <ShineBorder duration={18} />

                <div>
                  {/* Top Bar: Form Name + Countdown Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
                    <span className="text-xs uppercase font-bold tracking-wider text-[#2251ff] bg-blue-50 px-2.5 py-1 rounded">
                      {item.category} • {item.frequency}
                    </span>

                    {/* Countdown Badge */}
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                        isUrgent
                          ? 'bg-red-50 text-red-600 border border-red-200 animate-pulse'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      <Clock size={13} />
                      <span>{daysLeft} Days Left</span>
                    </div>
                  </div>

                  {/* Form Title & Day */}
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-slate-900 font-serif group-hover:text-[#2251ff] transition-colors">
                      {item.form}
                    </h3>
                    <span className="text-sm font-bold text-slate-500 font-mono">
                      Due: {item.dayOfMonth}th
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                    {item.description}
                  </p>

                  {/* Non-compliance risk box */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 flex items-start gap-2">
                    <ShieldAlert size={15} className="text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800 block">Delayed Filing Risk:</span>
                      <span>{item.consequence}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Rahul B. Kavale &amp; Co. Desk
                  </span>
                  <button
                    onClick={() => window.dispatchEvent(new Event('open-consultation'))}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2251ff] hover:text-[#0f2d59] cursor-pointer"
                  >
                    File with Us <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* WhatsApp Due-Date Reminder Callout Box */}
        <div className="bg-gradient-to-r from-[#0B1E36] to-[#163a66] text-white rounded-2xl p-8 shadow-xl border border-blue-900 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              <Smartphone size={14} className="text-emerald-400" /> Free Reminder Service
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-serif text-white">
              Get Monthly Due-Date Alerts on WhatsApp
            </h3>
            <p className="text-xs md:text-sm text-blue-200 leading-relaxed">
              Join 1,200+ business owners receiving automated advance reminders before GST, Income Tax, and MCA statutory deadlines. Zero spam.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 shrink-0">
            <input
              type="text"
              required
              placeholder="Enter WhatsApp Number or Email"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300/70 text-sm focus:outline-none focus:border-[#2251ff] min-w-[260px]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#2251ff] hover:bg-[#1a40cc] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <Bell size={14} /> Subscribe Free
            </button>
          </form>

          {subscribed && (
            <div className="w-full lg:w-auto text-emerald-400 font-bold text-xs flex items-center gap-2 bg-emerald-950/60 p-3 rounded-xl border border-emerald-800">
              <CheckCircle2 size={16} /> Subscribed! You will receive due-date alerts.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
