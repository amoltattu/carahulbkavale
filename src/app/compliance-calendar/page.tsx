'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  Search, 
  Filter, 
  ArrowRight, 
  ExternalLink,
  Printer,
  CalendarPlus,
  ShieldAlert,
  Building2,
  FileSpreadsheet,
  Check,
  ChevronRight
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import SchemaMarkup from '@/components/SchemaMarkup';
import CtaSupportBanner from '@/components/CtaSupportBanner';

interface ComplianceEvent {
  id: string;
  day: number;
  month: number; // 1 to 12
  monthName: string;
  year: number;
  formName: string;
  authority: 'CBDT' | 'CBIC' | 'MCA' | 'EPFO' | 'ESIC' | 'DGFT' | 'State Tax';
  category: 'income-tax' | 'gst' | 'mca' | 'payroll' | 'trade';
  categoryLabel: string;
  entities: ('pvt-ltd' | 'llp' | 'proprietor' | 'individual' | 'trust')[];
  entityLabels: string[];
  frequency: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual';
  priority: 'critical' | 'standard' | 'high';
  title: string;
  description: string;
  statutoryReference: string;
  latePenalty: string;
}

const COMPLIANCE_DATABASE: ComplianceEvent[] = [
  // ── APRIL ──
  {
    id: 'apr-07-tds',
    day: 7,
    month: 4,
    monthName: 'April',
    year: 2026,
    formName: 'Challan ITNS 281',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Monthly',
    priority: 'high',
    title: 'Deposit of Tax Deducted/Collected at Source (TDS/TCS)',
    description: 'Due date for depositing TDS and TCS deducted/collected for the month of March under Section 200 of the Income Tax Act.',
    statutoryReference: 'Income Tax Act 1961 Sec 200',
    latePenalty: 'Interest @ 1.5% per month from deduction date under Section 201(1A).'
  },
  {
    id: 'apr-11-gstr1',
    day: 11,
    month: 4,
    monthName: 'April',
    year: 2026,
    formName: 'GSTR-1',
    authority: 'CBIC',
    category: 'gst',
    categoryLabel: 'GST Filing',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Monthly',
    priority: 'high',
    title: 'GSTR-1 Monthly Return of Outward Supplies',
    description: 'Filing of details of outward supplies of goods and services for taxpayers with aggregate turnover > ₹5 Cr or monthly filers for March.',
    statutoryReference: 'CGST Act 2017 Sec 37',
    latePenalty: 'Late fee of ₹50/day (₹20/day for Nil return) under Section 47.'
  },
  {
    id: 'apr-15-pf-esic',
    day: 15,
    month: 4,
    monthName: 'April',
    year: 2026,
    formName: 'EPF ECR & ESIC Challan',
    authority: 'EPFO',
    category: 'payroll',
    categoryLabel: 'Payroll & Statutory',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship'],
    frequency: 'Monthly',
    priority: 'critical',
    title: 'PF & ESIC Monthly Contribution Deposit',
    description: 'Payment of Provident Fund (PF) and Employee State Insurance (ESIC) contributions for wages disbursed in March.',
    statutoryReference: 'EPF Scheme 1952 Para 38; ESI Act 1948',
    latePenalty: 'Disallowance of employee contribution under Sec 36(1)(va) + damages up to 25% p.a.'
  },
  {
    id: 'apr-20-gstr3b',
    day: 20,
    month: 4,
    monthName: 'April',
    year: 2026,
    formName: 'GSTR-3B',
    authority: 'CBIC',
    category: 'gst',
    categoryLabel: 'GST Filing',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Monthly',
    priority: 'critical',
    title: 'GSTR-3B Summary Return & Tax Payment',
    description: 'Monthly summary return of inward and outward supplies along with net tax payment for the month of March.',
    statutoryReference: 'CGST Act 2017 Sec 39',
    latePenalty: 'Interest @ 18% p.a. under Sec 50 + Late fee up to ₹50/day.'
  },
  {
    id: 'apr-30-msme1',
    day: 30,
    month: 4,
    monthName: 'April',
    year: 2026,
    formName: 'Form MSME-1',
    authority: 'MCA',
    category: 'mca',
    categoryLabel: 'MCA / ROC',
    entities: ['pvt-ltd'],
    entityLabels: ['Pvt Ltd / Public Co'],
    frequency: 'Half-Yearly',
    priority: 'high',
    title: 'Half-Yearly Return of Outstanding Dues to Micro/Small Enterprises',
    description: 'Mandatory disclosure by specified companies of payments due to MSME vendors outstanding for more than 45 days for Oct–March period.',
    statutoryReference: 'Companies Act 2013 Sec 405',
    latePenalty: 'Penalty of ₹20,000 on company + ₹1,000/day for continuing default under Sec 405(4).'
  },

  // ── MAY ──
  {
    id: 'may-07-tds',
    day: 7,
    month: 5,
    monthName: 'May',
    year: 2026,
    formName: 'Challan ITNS 281',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Monthly',
    priority: 'standard',
    title: 'Deposit of TDS/TCS for April',
    description: 'Monthly payment of tax deducted/collected at source for payments made in April.',
    statutoryReference: 'Income Tax Act 1961 Sec 200',
    latePenalty: 'Interest @ 1.5% per month from date of deduction.'
  },
  {
    id: 'may-11-gstr1',
    day: 11,
    month: 5,
    monthName: 'May',
    year: 2026,
    formName: 'GSTR-1',
    authority: 'CBIC',
    category: 'gst',
    categoryLabel: 'GST Filing',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Monthly',
    priority: 'high',
    title: 'GSTR-1 Outward Supplies for April',
    description: 'Filing outward supply details for taxpayers under monthly filing schedule.',
    statutoryReference: 'CGST Act 2017 Sec 37',
    latePenalty: 'Late fee of ₹50/day (₹20/day for Nil return).'
  },
  {
    id: 'may-20-gstr3b',
    day: 20,
    month: 5,
    monthName: 'May',
    year: 2026,
    formName: 'GSTR-3B',
    authority: 'CBIC',
    category: 'gst',
    categoryLabel: 'GST Filing',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Monthly',
    priority: 'critical',
    title: 'GSTR-3B Monthly Return for April',
    description: 'Summary return and tax settlement for supplies made during April.',
    statutoryReference: 'CGST Act 2017 Sec 39',
    latePenalty: 'Interest @ 18% p.a. + Late fee under Section 47.'
  },
  {
    id: 'may-30-form11-llp',
    day: 30,
    month: 5,
    monthName: 'May',
    year: 2026,
    formName: 'Form 11 (LLP)',
    authority: 'MCA',
    category: 'mca',
    categoryLabel: 'MCA / ROC',
    entities: ['llp'],
    entityLabels: ['Limited Liability Partnership (LLP)'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Annual Return of Limited Liability Partnership (LLP)',
    description: 'Mandatory filing of Form 11 containing details of partners, contributions, and management with ROC within 60 days of FY closure.',
    statutoryReference: 'LLP Act 2008 Sec 35; Rule 25(1)',
    latePenalty: 'Additional fee of ₹100 per day of delay without any maximum ceiling.'
  },
  {
    id: 'may-31-tds-q4',
    day: 31,
    month: 5,
    monthName: 'May',
    year: 2026,
    formName: 'Form 24Q / 26Q / 27Q',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Quarterly',
    priority: 'critical',
    title: 'Quarterly TDS Return Filing for Q4 (Jan–March)',
    description: 'Filing of quarterly TDS return for salary (Form 24Q) and non-salary payments (Form 26Q) made during January–March.',
    statutoryReference: 'Income Tax Act 1961 Sec 200(3)',
    latePenalty: 'Late filing fee of ₹200 per day under Section 234E + penalty under Sec 271H.'
  },

  // ── JUNE ──
  {
    id: 'jun-15-advtax-q1',
    day: 15,
    month: 6,
    monthName: 'June',
    year: 2026,
    formName: 'Challan ITNS 280',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / Advance Tax',
    entities: ['pvt-ltd', 'llp', 'proprietor', 'individual', 'trust'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship', 'Individual', 'Trust'],
    frequency: 'Quarterly',
    priority: 'critical',
    title: '1st Installment of Advance Tax (15% of Estimated Tax)',
    description: 'Mandatory payment of 15% of estimated net tax liability for FY 2026-27 for corporate and non-corporate assessees.',
    statutoryReference: 'Income Tax Act 1961 Sec 208 to 211',
    latePenalty: 'Simple interest @ 1% per month under Section 234C for deferment.'
  },
  {
    id: 'jun-30-dpt3',
    day: 30,
    month: 6,
    monthName: 'June',
    year: 2026,
    formName: 'Form DPT-03',
    authority: 'MCA',
    category: 'mca',
    categoryLabel: 'MCA / ROC',
    entities: ['pvt-ltd'],
    entityLabels: ['Pvt Ltd / Public Co'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Return of Deposits and Non-Deposit Outstanding Loans',
    description: 'Mandatory annual return by all companies (except government companies) disclosing outstanding receipt of money or loan not considered as deposit as on March 31.',
    statutoryReference: 'Companies Act 2013 Sec 73; Rule 16',
    latePenalty: 'Severe statutory fines up to ₹5,000 on company and default officers under Rule 21.'
  },
  {
    id: 'jun-30-dgft-iec',
    day: 30,
    month: 6,
    monthName: 'June',
    year: 2026,
    formName: 'e-IEC Updation',
    authority: 'DGFT',
    category: 'trade',
    categoryLabel: 'Foreign Trade / DGFT',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship'],
    frequency: 'Annual',
    priority: 'high',
    title: 'Mandatory Annual Import-Export Code (IEC) Updation',
    description: 'Statutory electronic confirmation/updation of IEC details on the DGFT portal during the April–June mandatory window.',
    statutoryReference: 'Foreign Trade Policy Para 2.05',
    latePenalty: 'Immediate deactivation of IEC, halting all customs export/import clearance.'
  },

  // ── JULY ──
  {
    id: 'jul-15-advtax-presumptive',
    day: 15,
    month: 7,
    monthName: 'July',
    year: 2026,
    formName: 'Challan ITNS 281',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship'],
    frequency: 'Monthly',
    priority: 'standard',
    title: 'Deposit of TDS/TCS for June',
    description: 'Payment of tax deducted at source for June transactions.',
    statutoryReference: 'Income Tax Act 1961 Sec 200',
    latePenalty: 'Interest @ 1.5% per month.'
  },
  {
    id: 'jul-31-itr-non-audit',
    day: 31,
    month: 7,
    monthName: 'July',
    year: 2026,
    formName: 'ITR-1 / ITR-2 / ITR-3 / ITR-4',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / ITR',
    entities: ['individual', 'proprietor'],
    entityLabels: ['Individual / Salaried', 'Proprietorship / Non-Audit Firm'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Income Tax Return (ITR) Filing for Non-Audit Assessees',
    description: 'Statutory deadline for filing income tax returns for individuals, HUFs, and non-audit business entities for AY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 139(1)',
    latePenalty: 'Late fee up to ₹5,000 under Sec 234F + interest @ 1% per month under Sec 234A.'
  },
  {
    id: 'jul-31-tds-q1',
    day: 31,
    month: 7,
    monthName: 'July',
    year: 2026,
    formName: 'Form 24Q / 26Q / 27Q',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Quarterly',
    priority: 'critical',
    title: 'TDS Quarterly Return Filing for Q1 (April–June)',
    description: 'Filing of quarterly statement of TDS for first quarter of FY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 200(3)',
    latePenalty: 'Fee of ₹200 per day under Section 234E.'
  },

  // ── SEPTEMBER ──
  {
    id: 'sep-15-advtax-q2',
    day: 15,
    month: 9,
    monthName: 'September',
    year: 2026,
    formName: 'Challan ITNS 280',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / Advance Tax',
    entities: ['pvt-ltd', 'llp', 'proprietor', 'individual', 'trust'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship', 'Individual', 'Trust'],
    frequency: 'Quarterly',
    priority: 'critical',
    title: '2nd Installment of Advance Tax (45% Cumulative)',
    description: 'Mandatory discharge of cumulative 45% of estimated tax liability for FY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 211',
    latePenalty: 'Interest @ 1% per month under Section 234C.'
  },
  {
    id: 'sep-30-dir3-kyc',
    day: 30,
    month: 9,
    monthName: 'September',
    year: 2026,
    formName: 'Form DIR-3 KYC / Web KYC',
    authority: 'MCA',
    category: 'mca',
    categoryLabel: 'MCA / ROC',
    entities: ['pvt-ltd'],
    entityLabels: ['Pvt Ltd / Public Co'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Mandatory Annual Director KYC (DIR-3 KYC)',
    description: 'Mandatory KYC verification for every individual holding a Director Identification Number (DIN) as on March 31.',
    statutoryReference: 'Companies (Appointment & Qualification of Directors) Rules Rule 12A',
    latePenalty: 'Deactivation of DIN + Mandatory late penalty fee of ₹5,000 per DIN.'
  },
  {
    id: 'sep-30-tax-audit-report',
    day: 30,
    month: 9,
    monthName: 'September',
    year: 2026,
    formName: 'Form 3CA / 3CB & Form 3CD',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / Audit',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Tax Audit Report Submission Under Section 44AB',
    description: 'Submission of formal Tax Audit Report by Practicing Chartered Accountant for entities with turnover exceeding statutory threshold.',
    statutoryReference: 'Income Tax Act 1961 Sec 44AB',
    latePenalty: 'Penalty under Section 271B equal to 0.5% of total turnover, up to ₹1,50,000.'
  },

  // ── OCTOBER ──
  {
    id: 'oct-30-form8-llp',
    day: 30,
    month: 10,
    monthName: 'October',
    year: 2026,
    formName: 'Form 8 (LLP)',
    authority: 'MCA',
    category: 'mca',
    categoryLabel: 'MCA / ROC',
    entities: ['llp'],
    entityLabels: ['Limited Liability Partnership (LLP)'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'LLP Statement of Account & Solvency',
    description: 'Mandatory annual filing of statement of accounts, solvency, and partner declaration with the Registrar of Companies.',
    statutoryReference: 'LLP Act 2008 Sec 34; Rule 24',
    latePenalty: 'Additional fee of ₹100 per day of delay without upper ceiling.'
  },
  {
    id: 'oct-31-itr-audit',
    day: 31,
    month: 10,
    monthName: 'October',
    year: 2026,
    formName: 'ITR-5 / ITR-6 / ITR-7',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / ITR',
    entities: ['pvt-ltd', 'llp', 'proprietor', 'trust'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Tax Audit Firm', 'Trust / NGO'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Income Tax Return (ITR) Filing for Audit Assessees',
    description: 'Statutory deadline for filing income tax return for corporate entities, LLPs, and audited business firms for AY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 139(1)',
    latePenalty: 'Late fee up to ₹5,000 + interest under Sec 234A + loss of carry-forward of business losses.'
  },
  {
    id: 'oct-31-tds-q2',
    day: 31,
    month: 10,
    monthName: 'October',
    year: 2026,
    formName: 'Form 24Q / 26Q / 27Q',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Quarterly',
    priority: 'high',
    title: 'TDS Quarterly Return for Q2 (July–Sept)',
    description: 'Quarterly statement of TDS for second quarter of FY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 200(3)',
    latePenalty: 'Late filing fee of ₹200 per day under Section 234E.'
  },

  // ── NOVEMBER ──
  {
    id: 'nov-29-aoc4-roc',
    day: 29,
    month: 11,
    monthName: 'November',
    year: 2026,
    formName: 'Form AOC-4 / AOC-4 XBRL',
    authority: 'MCA',
    category: 'mca',
    categoryLabel: 'MCA / ROC',
    entities: ['pvt-ltd'],
    entityLabels: ['Pvt Ltd / Public Co'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Financial Statements Filing with ROC (AOC-4 / AOC-4 XBRL)',
    description: 'Mandatory filing of audited financial statements, balance sheet, P&L, and directors report within 30 days of AGM.',
    statutoryReference: 'Companies Act 2013 Sec 137',
    latePenalty: 'Additional fee of ₹100 per day under Section 403 + prosecution of directors.'
  },
  {
    id: 'nov-30-gstr-itc-cutoff',
    day: 30,
    month: 11,
    monthName: 'November',
    year: 2026,
    formName: 'GSTR-3B Amendment Cutoff',
    authority: 'CBIC',
    category: 'gst',
    categoryLabel: 'GST Advisory',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Statutory Cutoff for Input Tax Credit (ITC) & Invoice Amendments',
    description: 'Last date to claim missed Input Tax Credit (ITC) or issue credit notes/debit notes for transactions pertaining to the preceding financial year.',
    statutoryReference: 'CGST Act 2017 Sec 16(4) & Sec 34(2)',
    latePenalty: 'Permanent forfeiture of unclaimed ITC; credit is permanently lost.'
  },

  // ── DECEMBER ──
  {
    id: 'dec-15-advtax-q3',
    day: 15,
    month: 12,
    monthName: 'December',
    year: 2026,
    formName: 'Challan ITNS 280',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / Advance Tax',
    entities: ['pvt-ltd', 'llp', 'proprietor', 'individual', 'trust'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship', 'Individual', 'Trust'],
    frequency: 'Quarterly',
    priority: 'critical',
    title: '3rd Installment of Advance Tax (75% Cumulative)',
    description: 'Mandatory payment of 75% cumulative advance tax liability for FY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 211',
    latePenalty: 'Interest @ 1% per month under Section 234C.'
  },
  {
    id: 'dec-31-gstr9-9c',
    day: 31,
    month: 12,
    monthName: 'December',
    year: 2026,
    formName: 'Form GSTR-9 & GSTR-9C',
    authority: 'CBIC',
    category: 'gst',
    categoryLabel: 'GST Filing',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Annual GST Return (GSTR-9) & Reconciliation Statement (GSTR-9C)',
    description: 'Mandatory annual GST return for registered taxpayers and reconciliation statement for entities with aggregate turnover exceeding ₹5 Crore.',
    statutoryReference: 'CGST Act 2017 Sec 44; Rule 80',
    latePenalty: 'Late fee of ₹200/day (₹100 CGST + ₹100 SGST) up to 0.5% of turnover.'
  },

  // ── JANUARY ──
  {
    id: 'jan-15-advtax-presumptive-itr',
    day: 15,
    month: 1,
    monthName: 'January',
    year: 2027,
    formName: 'Challan ITNS 281',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship'],
    frequency: 'Monthly',
    priority: 'standard',
    title: 'TDS/TCS Deposit for December',
    description: 'Monthly remittance of tax deducted at source for December.',
    statutoryReference: 'Income Tax Act 1961 Sec 200',
    latePenalty: 'Interest @ 1.5% per month.'
  },
  {
    id: 'jan-31-tds-q3',
    day: 31,
    month: 1,
    monthName: 'January',
    year: 2027,
    formName: 'Form 24Q / 26Q / 27Q',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / TDS',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Quarterly',
    priority: 'high',
    title: 'TDS Quarterly Return for Q3 (Oct–Dec)',
    description: 'Quarterly TDS return statement for third quarter of FY 2026-27.',
    statutoryReference: 'Income Tax Act 1961 Sec 200(3)',
    latePenalty: 'Late fee of ₹200/day under Sec 234E.'
  },

  // ── MARCH ──
  {
    id: 'mar-15-advtax-q4',
    day: 15,
    month: 3,
    monthName: 'March',
    year: 2027,
    formName: 'Challan ITNS 280',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax / Advance Tax',
    entities: ['pvt-ltd', 'llp', 'proprietor', 'individual', 'trust'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship', 'Individual', 'Trust'],
    frequency: 'Quarterly',
    priority: 'critical',
    title: '4th & Final Installment of Advance Tax (100%)',
    description: 'Mandatory discharge of 100% of estimated net tax liability for FY 2026-27 before the close of the financial year.',
    statutoryReference: 'Income Tax Act 1961 Sec 211',
    latePenalty: 'Interest @ 1% per month under Sec 234B & 234C on unpaid tax.'
  },
  {
    id: 'mar-31-sec43b-msme-audit',
    day: 31,
    month: 3,
    monthName: 'March',
    year: 2027,
    formName: 'Year-End Ledger Audit',
    authority: 'CBDT',
    category: 'income-tax',
    categoryLabel: 'Income Tax Advisory',
    entities: ['pvt-ltd', 'llp', 'proprietor'],
    entityLabels: ['Pvt Ltd / Public Co', 'LLP', 'Proprietorship / Firm'],
    frequency: 'Annual',
    priority: 'critical',
    title: 'Financial Year-End Closing & Section 43B(h) MSME Clearance',
    description: 'Crucial audit deadline to reconcile supplier balances and settle outstanding invoices of Micro and Small enterprises within 15/45 days to avoid expense disallowance under Section 43B(h).',
    statutoryReference: 'Income Tax Act 1961 Sec 43B(h)',
    latePenalty: '100% tax disallowance of overdue amount added to taxable profits.'
  }
];

const MONTHS = [
  { num: 4, name: 'April' },
  { num: 5, name: 'May' },
  { num: 6, name: 'June' },
  { num: 7, name: 'July' },
  { num: 8, name: 'August' },
  { num: 9, name: 'September' },
  { num: 10, name: 'October' },
  { num: 11, name: 'November' },
  { num: 12, name: 'December' },
  { num: 1, name: 'January' },
  { num: 2, name: 'February' },
  { num: 3, name: 'March' },
];

export default function ComplianceCalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1); // Current month default
  const [selectedEntity, setSelectedEntity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredEvents = useMemo(() => {
    return COMPLIANCE_DATABASE.filter((event) => {
      const matchesMonth = selectedMonth === 0 || event.month === selectedMonth;
      const matchesEntity = selectedEntity === 'all' || event.entities.includes(selectedEntity as any);
      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !q || 
        event.title.toLowerCase().includes(q) ||
        event.formName.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q) ||
        event.statutoryReference.toLowerCase().includes(q);
      
      return matchesMonth && matchesEntity && matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (a.month === b.month) return a.day - b.day;
      // Order FY: April (4) to March (3)
      const orderA = a.month >= 4 ? a.month - 3 : a.month + 9;
      const orderB = b.month >= 4 ? b.month - 3 : b.month + 9;
      return orderA - orderB;
    });
  }, [selectedMonth, selectedEntity, selectedCategory, searchQuery]);

  const generateGoogleCalendarUrl = (event: ComplianceEvent) => {
    const eventYear = event.month >= 4 ? 2026 : 2027;
    const pad = (n: number) => n.toString().padStart(2, '0');
    const startStr = `${eventYear}${pad(event.month)}${pad(event.day)}T090000Z`;
    const endStr = `${eventYear}${pad(event.month)}${pad(event.day)}T180000Z`;
    const title = encodeURIComponent(`Due Date: ${event.formName} - ${event.title}`);
    const details = encodeURIComponent(`${event.description}\n\nStatutory Ref: ${event.statutoryReference}\nLate Penalty: ${event.latePenalty}\n\nCompliance reminder by Rahul B. Kavale & Co. (https://www.rahulbkavaleandco.com)`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=India`;
  };

  const handleCopyLink = (event: ComplianceEvent) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(
        `Statutory Due Date: ${event.formName} (${event.day} ${event.monthName}) - ${event.title}. Penalty: ${event.latePenalty}`
      );
      setCopiedId(event.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <>
      <SchemaMarkup
        type="BreadcrumbList"
        data={[
          { name: "Home", item: "https://www.rahulbkavaleandco.com" },
          { name: "Compliance Calendar", item: "https://www.rahulbkavaleandco.com/compliance-calendar" },
        ]}
      />

      <div className="bg-[#ffffff] min-h-screen font-sans pb-20">
        
        {/* ── HERO HEADER BANNER (Royal Navy Tint) ── */}
        <section className="relative bg-[#0B1E36] text-white pt-28 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-12 overflow-hidden min-h-[340px] sm:min-h-[380px] flex items-center">
          
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/home/why-global.jpg"
              alt="Compliance Calendar & Due Date Diary"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#143ea0]/92 via-[#0f2f79]/88 to-[#071638]/92 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e2c70]/40 via-transparent to-[#071638]/60" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider uppercase text-blue-200">
                  <Calendar size={12} className="text-blue-300" />
                  <span>Statutory Compliance Diary &bull; FY 2026-27</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
                  <span className="block font-sans font-bold text-white">Tax Due Date Diary &amp;</span>
                  <span 
                    className="block italic font-normal"
                    style={{
                      fontFamily: 'var(--font-playfair-display), Georgia, serif',
                      background: 'linear-gradient(135deg, #ffffff 0%, #b8d0ff 50%, #60a5fa 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Compliance Calendar
                  </span>
                </h1>
                <p className="text-slate-200 text-sm sm:text-base max-w-2xl font-light leading-relaxed pt-1">
                  Never miss a statutory tax filing deadline. Interactive schedule of Income Tax, GST, MCA ROC, TDS, and Payroll compliance dates with late penalty alerts and Google Calendar reminders.
                </p>
              </div>

              {/* Action Box */}
              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/15 text-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-slate-300 font-semibold">Active Calendar Year</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500 text-white">FY 2026-27</span>
                </div>
                <p className="text-xs text-slate-300 leading-normal">
                  Covers CBDT, CBIC, MCA V3, EPFO, and DGFT notifications for Private Limited, LLP, and Proprietorship entities.
                </p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs text-white font-semibold transition-all cursor-pointer"
                  >
                    <Printer size={13} />
                    <span>Print Calendar</span>
                  </button>
                  <Link 
                    href="/newsletter"
                    className="inline-flex items-center gap-1 text-xs text-blue-200 hover:text-white"
                  >
                    <span>Get Email Alerts &rarr;</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── BREADCRUMB STRIP ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <Breadcrumb
            plain
            items={[
              { label: 'Compliance Calendar', href: '/compliance-calendar' },
            ]}
          />
        </div>

        {/* ── 12-MONTH HORIZONTAL SWITCHER ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Calendar size={14} className="text-[#2251ff]" />
                Select Month:
              </span>
              <button
                onClick={() => setSelectedMonth(0)}
                className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
                  selectedMonth === 0 
                    ? 'bg-[#2251ff] text-white' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                View Entire Year
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
              {MONTHS.map((m) => {
                const isSelected = selectedMonth === m.num;
                return (
                  <button
                    key={m.num}
                    onClick={() => setSelectedMonth(m.num)}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#2251ff] text-white shadow-sm ring-2 ring-blue-400/30'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <span className="block">{m.name.slice(0, 3)}</span>
                    <span className="text-[10px] font-normal opacity-75">{m.num >= 4 ? '2026' : '2027'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FILTERS & LIVE SEARCH ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Form, Tax or Act..."
                className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2251ff]"
              />
            </div>

            {/* Entity Selector */}
            <div className="relative">
              <select
                value={selectedEntity}
                onChange={(e) => setSelectedEntity(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#2251ff] cursor-pointer"
              >
                <option value="all">Entity: All Business Types</option>
                <option value="pvt-ltd">Private Limited / Public Companies</option>
                <option value="llp">Limited Liability Partnerships (LLP)</option>
                <option value="proprietor">Proprietorship &amp; Partnership Firms</option>
                <option value="individual">Individuals &amp; Salaried</option>
                <option value="trust">Trusts &amp; NGOs (12A/80G)</option>
              </select>
            </div>

            {/* Category Selector */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#2251ff] cursor-pointer"
              >
                <option value="all">Category: All Compliance Taxes</option>
                <option value="income-tax">Income Tax &amp; Advance Tax</option>
                <option value="gst">GST Returns (1, 3B, 9/9C)</option>
                <option value="mca">MCA &amp; ROC Filings</option>
                <option value="payroll">Payroll (PF, ESIC, PT)</option>
                <option value="trade">Foreign Trade &amp; DGFT</option>
              </select>
            </div>

          </div>
        </section>

        {/* ── DUE DATES SCHEDULE ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
            <h2 className="text-lg sm:text-xl font-bold text-[#0B1E36]">
              {selectedMonth === 0 ? 'All Statutory Deadlines FY 2026-27' : `Deadlines for ${MONTHS.find(m => m.num === selectedMonth)?.name || ''}`}
              <span className="text-xs font-normal text-slate-500 ml-2">({filteredEvents.length} deadlines found)</span>
            </h2>
            <div className="text-xs text-slate-500 hidden sm:block">
              Click &ldquo;Add to Calendar&rdquo; for instant Google Calendar alert
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
              <Calendar className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No statutory deadlines match the selected filters</p>
              <p className="text-xs text-slate-500 mt-0.5">Try choosing a different month or selecting &ldquo;All Entities&rdquo;</p>
              <button
                onClick={() => { setSelectedMonth(0); setSelectedEntity('all'); setSelectedCategory('all'); setSearchQuery(''); }}
                className="mt-3 px-4 py-1.5 text-xs font-semibold bg-[#2251ff] text-white rounded-lg hover:bg-blue-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-[#2251ff]/30 transition-all p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  
                  {/* Left Date Block + Content */}
                  <div className="flex items-start gap-4 sm:gap-5 flex-1">
                    
                    {/* Date Pill */}
                    <div className="w-16 sm:w-20 rounded-xl bg-slate-100 border border-slate-200 text-center py-2.5 shrink-0 flex flex-col justify-center">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] leading-none">
                        {event.day}
                      </span>
                      <span className="text-[10.5px] uppercase font-bold text-slate-500 tracking-wider mt-1">
                        {event.monthName.slice(0, 3)} {event.year}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="space-y-1.5 flex-1">
                      
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-blue-50 text-[#2251ff] border border-blue-100">
                          {event.formName}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10.5px] font-medium bg-slate-100 text-slate-700">
                          {event.categoryLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10.5px] font-medium bg-slate-100 text-slate-700">
                          {event.authority}
                        </span>
                        {event.priority === 'critical' && (
                          <span className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
                            <AlertTriangle size={11} /> High Penalty
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-bold text-[#0B1E36] leading-snug">
                        {event.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                        {event.description}
                      </p>

                      {/* Applicable Entities */}
                      <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-600">Applicable To:</span>
                        {event.entityLabels.map((ent, idx) => (
                          <span key={idx} className="bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                            {ent}
                          </span>
                        ))}
                      </div>

                      {/* Penalty Note Alert */}
                      <div className="mt-2 p-2.5 rounded-lg bg-amber-50/80 border border-amber-200/80 text-amber-900 text-xs flex items-start gap-2">
                        <ShieldAlert size={14} className="text-amber-700 shrink-0 translate-y-0.5" />
                        <div>
                          <strong>Statutory Consequence:</strong> {event.latePenalty}
                          <span className="ml-2 text-amber-800 font-mono text-[10.5px]">({event.statutoryReference})</span>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Right Actions */}
                  <div className="flex sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    
                    {/* Google Calendar Button */}
                    <a
                      href={generateGoogleCalendarUrl(event)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2251ff] hover:bg-blue-700 text-white text-xs font-bold shadow-2xs transition-all cursor-pointer"
                      title="Add reminder to your Google Calendar"
                    >
                      <CalendarPlus size={14} />
                      <span>Add to Calendar</span>
                    </a>

                    {/* Copy Summary */}
                    <button
                      onClick={() => handleCopyLink(event)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
                      title="Copy compliance reminder"
                    >
                      {copiedId === event.id ? (
                        <>
                          <Check size={13} className="text-emerald-600" />
                          <span className="text-emerald-700">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Clock size={13} />
                          <span>Copy Reminder</span>
                        </>
                      )}
                    </button>

                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

        {/* ── STATUTORY ADVISORY SUMMARY ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-[#0B1E36]">
              Important Statutory Compliance Notes &amp; Safe Harbors
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600 leading-relaxed">
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1.5">
                <h4 className="font-bold text-slate-900">MCA Additional Fees under Sec 403</h4>
                <p>
                  Any delay in filing corporate annual returns (AOC-4, MGT-7, Form 11, Form 8) incurs an unavoidable statutory additional fee of ₹100 per day per form with zero upper ceiling.
                </p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1.5">
                <h4 className="font-bold text-slate-900">Section 43B(h) MSME Disallowance</h4>
                <p>
                  Payments to registered Micro and Small suppliers must be cleared strictly within 15 days (or 45 days under written agreement). Overdue amounts cannot be claimed as tax deductions for that FY.
                </p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1.5">
                <h4 className="font-bold text-slate-900">GST Input Tax Credit (ITC) Deadlines</h4>
                <p>
                  Input Tax Credit for any financial year must be claimed and invoice adjustments settled on or before November 30 of the subsequent year. Unclaimed ITC after this date is permanently forfeited.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CROSS LINKS ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-gradient-to-r from-[#0B1E36] to-[#143ea0] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-lg sm:text-xl font-bold">Want Us to Handle Your Corporate Compliance?</h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
                Our retainer compliance management ensures 100% on-time ITR, GST, and MCA filings with complete audit defense. Schedule an advisory call with our Managing Partner.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/newsletter"
                className="px-5 py-2.5 rounded-lg bg-white text-[#0B1E36] text-xs sm:text-sm font-bold hover:bg-slate-100 shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Subscribe to Due Date Alerts</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/services"
                className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2"
              >
                <span>Explore Practice Services</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── BOTTOM CTA ADVISORY BANNER ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CtaSupportBanner />
        </div>

      </div>
    </>
  );
}
