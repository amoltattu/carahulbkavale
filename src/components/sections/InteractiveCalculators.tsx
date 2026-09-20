'use client';

import React, { useState } from 'react';
import { Calculator, Percent, ArrowRight, TrendingDown, Sparkles } from 'lucide-react';

export default function InteractiveCalculators() {
  const [activeTab, setActiveTab] = useState<'tax' | 'gst'>('tax');

  // Income Tax Calculator State
  const [income, setIncome] = useState<number>(1200000);
  const [deductions80C, setDeductions80C] = useState<number>(150000);
  const [deductions80D, setDeductions80D] = useState<number>(25000);
  const [hraDeduction, setHraDeduction] = useState<number>(100000);

  // GST Calculator State
  const [amount, setAmount] = useState<number>(10000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [isInclusive, setIsInclusive] = useState<boolean>(false);

  // Income Tax Calculations FY 2026-27 (New vs Old)
  const calcNewRegimeTax = (gross: number) => {
    const taxable = Math.max(0, gross - 75000);
    if (taxable <= 700000) return 0;
    let tax = 0;
    if (taxable > 300000) tax += Math.min(taxable - 300000, 400000) * 0.05;
    if (taxable > 700000) tax += Math.min(taxable - 700000, 300000) * 0.10;
    if (taxable > 1000000) tax += Math.min(taxable - 1000000, 200000) * 0.15;
    if (taxable > 1200000) tax += Math.min(taxable - 1200000, 300000) * 0.20;
    if (taxable > 1500000) tax += (taxable - 1500000) * 0.30;
    return Math.round(tax * 1.04);
  };

  const calcOldRegimeTax = (gross: number, d80C: number, d80D: number, hra: number) => {
    const totalDeduction = 50000 + Math.min(d80C, 150000) + Math.min(d80D, 50000) + hra;
    const taxable = Math.max(0, gross - totalDeduction);
    if (taxable <= 500000) return 0;
    let tax = 0;
    if (taxable > 250000) tax += Math.min(taxable - 250000, 250000) * 0.05;
    if (taxable > 500000) tax += Math.min(taxable - 500000, 500000) * 0.20;
    if (taxable > 1000000) tax += (taxable - 1000000) * 0.30;
    return Math.round(tax * 1.04);
  };

  const oldTax = calcOldRegimeTax(income, deductions80C, deductions80D, hraDeduction);
  const newTax = calcNewRegimeTax(income);
  const taxSavings = Math.abs(oldTax - newTax);
  const isNewBetter = newTax <= oldTax;
  const betterRegime = isNewBetter ? 'New Tax Regime' : 'Old Tax Regime';

  // GST Calculation
  const calcGst = () => {
    if (isInclusive) {
      const net = (amount * 100) / (100 + gstRate);
      const gstVal = amount - net;
      return { netAmount: Math.round(net), gstAmount: Math.round(gstVal), totalAmount: amount };
    } else {
      const gstVal = (amount * gstRate) / 100;
      return { netAmount: amount, gstAmount: Math.round(gstVal), totalAmount: Math.round(amount + gstVal) };
    }
  };

  const gstResult = calcGst();

  const formatCurrency = (val: number) => {
    return '₹' + val.toLocaleString('en-IN');
  };

  return (
    <section id="calculators" className="py-16 md:py-24 bg-[#f8fafc] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Split Layout matching User's Hand Drawing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN (4 Cols): Title + Subtitle + Vertical Tabs */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-slate-900 tracking-tight leading-tight">
                Tax &amp; GST <span className="relative inline-block pb-1.5"><em className="text-[#2251ff] not-italic">Calculators</em><span className="absolute left-0 bottom-0 w-full h-1.5 bg-[#2251ff] rounded-full" /></span>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mt-3 font-medium">
                Free decision-making tools for business owners, finance heads, and salaried professionals.
              </p>
            </div>

            {/* Vertical Stacked Tabs (Matching Hand Drawing) */}
            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={() => setActiveTab('tax')}
                className={`w-full flex items-center justify-between p-4 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer border ${
                  activeTab === 'tax'
                    ? 'bg-[#0B1E36] text-white border-[#2251ff] shadow-lg ring-2 ring-[#2251ff]/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Calculator size={18} className={activeTab === 'tax' ? 'text-[#2251ff]' : 'text-slate-400'} />
                  Income Tax (Old vs New)
                </span>
                <ArrowRight size={16} className={activeTab === 'tax' ? 'text-[#2251ff]' : 'opacity-0'} />
              </button>

              <button
                onClick={() => setActiveTab('gst')}
                className={`w-full flex items-center justify-between p-4 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer border ${
                  activeTab === 'gst'
                    ? 'bg-[#0B1E36] text-white border-[#2251ff] shadow-lg ring-2 ring-[#2251ff]/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Percent size={18} className={activeTab === 'gst' ? 'text-[#2251ff]' : 'text-slate-400'} />
                  GST Calculator
                </span>
                <ArrowRight size={16} className={activeTab === 'gst' ? 'text-[#2251ff]' : 'opacity-0'} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (8 Cols): Active Calculator Box (Matching Hand Drawing) */}
          <div className="lg:col-span-8">
            
            {/* TAB 1: Income Tax Calculator */}
            {activeTab === 'tax' && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-serif text-slate-900 tracking-tight">
                    Income &amp; Deductions (FY 2026-27)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Calculate your tax liability under Old and New tax regimes automatically.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Inputs */}
                  <div className="md:col-span-6 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Annual Gross Income (₹):
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-serif font-bold text-base">₹</span>
                        <input
                          type="number"
                          value={income}
                          onChange={(e) => setIncome(Number(e.target.value))}
                          className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-300 text-slate-900 bg-slate-50 text-base font-bold font-serif focus:bg-white focus:outline-none focus:border-[#2251ff]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                          80C (₹):
                        </label>
                        <input
                          type="number"
                          value={deductions80C}
                          onChange={(e) => setDeductions80C(Number(e.target.value))}
                          className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-slate-900 bg-slate-50 text-xs font-bold font-serif"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                          80D (₹):
                        </label>
                        <input
                          type="number"
                          value={deductions80D}
                          onChange={(e) => setDeductions80D(Number(e.target.value))}
                          className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-slate-900 bg-slate-50 text-xs font-bold font-serif"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                          HRA (₹):
                        </label>
                        <input
                          type="number"
                          value={hraDeduction}
                          onChange={(e) => setHraDeduction(Number(e.target.value))}
                          className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-slate-900 bg-slate-50 text-xs font-bold font-serif"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Output Dashboard (Clean Light Theme) */}
                  <div className="md:col-span-6 bg-gradient-to-br from-blue-50/70 via-white to-blue-50/40 text-slate-900 border-2 border-[#2251ff] p-5 rounded-2xl shadow-md relative overflow-hidden space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <span className="text-[11px] uppercase font-bold tracking-wider text-slate-600">
                        Regime Comparison
                      </span>
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                        <Sparkles size={11} /> {betterRegime}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className={`p-3 rounded-xl border transition-all ${
                        !isNewBetter 
                          ? 'bg-blue-50 border-[#2251ff] ring-2 ring-[#2251ff]/30' 
                          : 'bg-white border-slate-200'
                      }`}>
                        <span className="block text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                          Old Regime
                        </span>
                        <span className="block font-serif text-2xl font-extrabold text-slate-900 mt-1">
                          {formatCurrency(oldTax)}
                        </span>
                      </div>

                      <div className={`p-3 rounded-xl border transition-all ${
                        isNewBetter 
                          ? 'bg-blue-50 border-[#2251ff] ring-2 ring-[#2251ff]/30' 
                          : 'bg-white border-slate-200'
                      }`}>
                        <span className="block text-[11px] text-[#2251ff] font-bold uppercase tracking-wider">
                          New Regime
                        </span>
                        <span className="block font-serif text-2xl font-extrabold text-[#2251ff] mt-1">
                          {formatCurrency(newTax)}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 flex items-center gap-1.5">
                        <TrendingDown size={15} className="text-emerald-600" /> Savings:
                      </span>
                      <strong className="text-base font-serif font-black text-emerald-700">
                        {formatCurrency(taxSavings)}
                      </strong>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* TAB 2: GST Calculator */}
            {activeTab === 'gst' && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-serif text-slate-900 tracking-tight">
                    GST Calculation Inputs
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Calculate net amount, CGST, SGST, and total invoice value instantly.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  <div className="md:col-span-6 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Base Amount (₹):
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-serif font-bold text-base">₹</span>
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(Number(e.target.value))}
                          className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-300 text-slate-900 bg-slate-50 text-base font-bold font-serif focus:bg-white focus:outline-none focus:border-[#2251ff]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        GST Rate:
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[5, 12, 18, 28].map(rate => (
                          <button
                            key={rate}
                            onClick={() => setGstRate(rate)}
                            className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              gstRate === rate
                                ? 'bg-[#0B1E36] text-white ring-2 ring-[#2251ff]'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {rate}%
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        onClick={() => setIsInclusive(!isInclusive)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isInclusive
                            ? 'bg-[#2251ff] text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {isInclusive ? 'GST Inclusive' : 'GST Exclusive'}
                      </button>
                      <span className="text-xs text-slate-500 font-medium">
                        {isInclusive ? 'Amount includes GST' : 'GST added on top'}
                      </span>
                    </div>
                  </div>

                  {/* Output Card (Clean Light Theme) */}
                  <div className="md:col-span-6 bg-gradient-to-br from-blue-50/70 via-white to-blue-50/40 text-slate-900 border-2 border-[#2251ff] p-5 rounded-2xl shadow-md relative overflow-hidden space-y-3">
                    <h4 className="text-[11px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-2">
                      Tax Breakdown
                    </h4>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">Net Amount:</span>
                        <strong className="text-slate-900 font-serif font-bold text-sm">₹{gstResult.netAmount.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">CGST ({(gstRate / 2)}%):</span>
                        <strong className="text-slate-900 font-serif font-bold text-sm">₹{Math.round(gstResult.gstAmount / 2).toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">SGST ({(gstRate / 2)}%):</span>
                        <strong className="text-slate-900 font-serif font-bold text-sm">₹{Math.round(gstResult.gstAmount / 2).toLocaleString('en-IN')}</strong>
                      </div>

                      <div className="flex justify-between items-center text-sm pt-3 border-t border-slate-200 font-bold">
                        <span className="text-[#2251ff]">Total Invoice Amount:</span>
                        <strong className="text-emerald-700 font-serif text-xl font-black">₹{gstResult.totalAmount.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
