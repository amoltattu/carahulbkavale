'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, ChevronRight, X, ShieldCheck, Scale, Award } from 'lucide-react';
import { ServiceDetails } from '@/data/servicesData';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ServicesDirectoryProps {
  allServices?: ServiceDetails[];
  initialCategory?: string;
  hideCategoryTabs?: boolean;
  breadcrumbItems?: BreadcrumbItem[];
}

export interface IndividualServiceItem {
  id: string;
  title: string;
  desc: string;
  href: string;
  category: 'income-tax' | 'gst-services' | 'corporate-law';
  categoryLabel: string;
}

export interface PrimaryPracticeCategory {
  key: 'income-tax' | 'gst-services' | 'corporate-law';
  title: string;
  description: string;
  icon: any;
  categoryLink: string;
  services: IndividualServiceItem[];
}

const PRIMARY_PRACTICE_CATEGORIES: PrimaryPracticeCategory[] = [
  {
    key: 'income-tax',
    title: 'Income Tax Practice & Advisory',
    description: 'Scrutiny assessments, appellate representations (CIT/ITAT), survey/search defense, tax planning, statutory audits, and returns.',
    icon: Award,
    categoryLink: '/services/income-tax',
    services: [
      {
        id: 'assessing-officer',
        title: 'Representation Before Assessing Officer',
        desc: 'Representation and assistance before the Income Tax Assessing Officer for scrutiny assessments, notices, submissions, and related proceedings.',
        href: '/services/income-tax/assessing-officer',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'cit-appeals',
        title: 'CIT (Appeals) Representation',
        desc: 'Assistance and representation before the Commissioner of Income Tax (Appeals) for challenging disputed tax assessments, additions, disallowances, and related Income Tax orders.',
        href: '/services/income-tax/cit-appeals',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'itat-appeals',
        title: 'ITAT – Income Tax Appellate Tribunal',
        desc: 'Assistance and representation before the Income Tax Appellate Tribunal (ITAT) in disputes arising from Income Tax assessments and appellate orders.',
        href: '/services/income-tax/itat-appeals',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'survey-assessment',
        title: 'Survey & Assessment',
        desc: 'Assistance and representation in Income Tax survey and subsequent assessment proceedings, including documentation, submissions, and compliance support.',
        href: '/services/income-tax/survey-assessment',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'search-assessment',
        title: 'Search & Assessment',
        desc: 'Assistance and representation in Income Tax search-related proceedings and subsequent assessment matters, including documentation, analysis, submissions, and compliance support.',
        href: '/services/income-tax/search-assessment',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'seizure-assessment',
        title: 'Seizure & Assessment',
        desc: 'Assistance in Income Tax seizure-related matters and subsequent assessment proceedings, including financial analysis, documentation, reconciliations, submissions, and compliance support.',
        href: '/services/income-tax/seizure-assessment',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'individual-tax-planning',
        title: 'Individual Tax Planning',
        desc: 'Personalized Income Tax planning for individuals to structure income, investments, deductions, and financial decisions in a tax-efficient and compliant manner.',
        href: '/services/income-tax/individual-tax-planning',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'corporate-tax-planning',
        title: 'Corporate Tax Planning',
        desc: 'Strategic corporate tax planning to help companies manage their Income Tax liability, optimize available tax benefits, and structure business transactions in a tax-efficient and compliant manner.',
        href: '/services/income-tax/corporate-tax-planning',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'firm-llp-tax-planning',
        title: 'Firm & LLP Tax Planning',
        desc: 'Strategic Income Tax planning for partnership firms and LLPs to manage tax liability, optimize eligible deductions, structure partner remuneration, and maintain tax compliance.',
        href: '/services/income-tax/firm-llp-tax-planning',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'itr-filing',
        title: 'Income Tax Return Filing',
        desc: 'Income Tax Return filing services for individuals, professionals, businesses, firms, LLPs, and companies with accurate reporting and timely compliance.',
        href: '/services/income-tax/itr-filing',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'income-tax-audit',
        title: 'Income Tax Audit',
        desc: 'Income Tax audit services to examine financial records, verify tax compliance, identify reporting requirements, and prepare the applicable tax audit report.',
        href: '/services/income-tax/income-tax-audit',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'tds-tcs-filing',
        title: 'TDS & TCS Filing',
        desc: 'TDS and TCS compliance services covering deduction, collection, reconciliation, return filing, certificates, and related Income Tax compliance requirements.',
        href: '/services/income-tax/tds-tcs-filing',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: '12a-registration',
        title: '12A Registration',
        desc: 'Assistance for registration of eligible charitable or religious trusts and institutions under Section 12A/12AB of the Income-tax Act to access applicable income tax exemption benefits.',
        href: '/services/income-tax/12a-registration',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: '80g-registration',
        title: '80G Registration',
        desc: 'Assistance for obtaining approval under Section 80G for eligible charitable institutions, trusts, and organizations, enabling qualifying donors to claim applicable tax deductions on donations.',
        href: '/services/income-tax/80g-registration',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'tan-registration',
        title: 'TAN Registration',
        desc: 'Assistance with Tax Deduction and Collection Account Number (TAN) registration for entities required to deduct or collect tax at source under applicable Income Tax provisions.',
        href: '/services/income-tax/tan-registration',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'pan-registration',
        title: 'PAN Registration',
        desc: 'Assistance with Permanent Account Number (PAN) application and registration for individuals, businesses, firms, companies, trusts, and other eligible entities.',
        href: '/services/income-tax/pan-registration',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'nri-taxation',
        title: 'NRI Taxation',
        desc: 'Comprehensive Income Tax advisory and compliance services for Non-Resident Indians covering Indian income, investments, property, capital gains, TDS, and ITR filing.',
        href: '/services/income-tax/nri-taxation',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'statutory-audit',
        title: 'Statutory Audit',
        desc: 'Statutory audit services to independently examine financial statements, accounting records, internal controls, and statutory compliance in accordance with applicable laws and standards.',
        href: '/services/income-tax/statutory-audit',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'stock-audit',
        title: 'Stock Audit',
        desc: 'Stock audit services to independently verify inventory quantities, valuation, records, and related financial information for businesses, lenders, and other stakeholders.',
        href: '/services/income-tax/stock-audit',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'bank-audit',
        title: 'Bank Audit',
        desc: 'Bank audit and banking compliance services covering loan accounts, advances, documentation, internal controls, asset classification, and financial verification.',
        href: '/services/income-tax/bank-audit',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'cooperative-audit',
        title: 'Co-operative Audit',
        desc: 'Audit services for co-operative societies covering financial records, statutory compliance, member transactions, internal controls, and applicable co-operative law requirements.',
        href: '/services/income-tax/cooperative-audit',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      },
      {
        id: 'trust-audit',
        title: 'Trust Audit',
        desc: 'Audit services for charitable and religious trusts covering financial records, utilization of funds, statutory compliance, and applicable Income Tax reporting requirements.',
        href: '/services/income-tax/trust-audit',
        category: 'income-tax',
        categoryLabel: 'Income Tax'
      }
    ]
  },
  {
    key: 'gst-services',
    title: 'Goods & Services Tax (GST)',
    description: 'GST registrations, monthly/annual return filings, GSTR-9C reconciliations, scrutiny notices, GSTAT appeals, and refunds.',
    icon: ShieldCheck,
    categoryLink: '/services/gst-services',
    services: [
      {
        id: 'gst-registration',
        title: 'GST Registration',
        desc: 'GST registration services for businesses, professionals, firms, LLPs, and companies, including eligibility assessment, documentation, application filing, and follow-up.',
        href: '/services/gst-services/gst-registration',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-amendment',
        title: 'GST Amendment',
        desc: 'GST amendment services to update business, registration, contact, bank, address, authorized signatory, and other GST registration details accurately and compliantly.',
        href: '/services/gst-services/gst-amendment',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'regular-gst-returns',
        title: 'Regular GST Returns',
        desc: 'GST return filing services for regular taxpayers, covering sales, purchases, input tax credit, tax liability, reconciliations, and timely GST compliance.',
        href: '/services/gst-services/regular-gst-returns',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'annual-gst-return',
        title: 'Annual GST Return',
        desc: 'Annual GST return filing services covering reconciliation of turnover, outward supplies, input tax credit, tax payments, and year-end GST compliance.',
        href: '/services/gst-services/annual-gst-return',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'final-gst-return',
        title: 'Final GST Return',
        desc: 'Assistance with final GST return and closure compliance for businesses discontinuing GST registration, including reconciliation, pending returns, tax liabilities, and cancellation-related requirements.',
        href: '/services/gst-services/final-gst-return',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-reconciliation-gstr-9c',
        title: 'GST Reconciliation & GSTR-9C',
        desc: 'GST reconciliation and GSTR-9C services to reconcile financial statements with GST returns, identify differences, and complete applicable annual GST compliance.',
        href: '/services/gst-services/gst-reconciliation-gstr-9c',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'eway-bill-registration',
        title: 'E-Way Bill Registration',
        desc: 'Assistance with E-Way Bill registration and setup for GST-registered businesses, including portal access, user configuration, and compliance guidance.',
        href: '/services/gst-services/eway-bill-registration',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'e-invoice-registration',
        title: 'E-Invoice Registration',
        desc: 'E-Invoice registration and implementation support for eligible GST taxpayers, including portal setup, applicability review, configuration, and compliance guidance.',
        href: '/services/gst-services/e-invoice-registration',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'regular-gst-scrutiny',
        title: 'Regular GST Scrutiny',
        desc: 'GST scrutiny support for taxpayers facing verification or scrutiny of GST returns, including reconciliation, notice review, documentation, and response assistance.',
        href: '/services/gst-services/regular-gst-scrutiny',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-audit',
        title: 'GST Audit',
        desc: 'GST audit and compliance review services covering GST returns, books of account, input tax credit, tax liability, reconciliations, and statutory reporting requirements.',
        href: '/services/gst-services/gst-audit',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-investigation',
        title: 'GST Investigation',
        desc: 'GST investigation support for businesses facing departmental inquiries, inspections, searches, summons, or suspected GST irregularities, with documentation, reconciliation, and representation assistance.',
        href: '/services/gst-services/gst-investigation',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-survey-search',
        title: 'GST Survey & Search',
        desc: 'GST survey and search support for businesses facing departmental inspection, search, seizure, summons, or related GST enforcement proceedings.',
        href: '/services/gst-services/gst-survey-search',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'state-tax-officer-representation',
        title: 'State Tax Officer Representation',
        desc: 'Representation and compliance support before State GST authorities for notices, assessments, scrutiny, audits, investigations, and other GST proceedings.',
        href: '/services/gst-services/state-tax-officer-representation',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'commissioner-representation',
        title: 'Commissioner Representation',
        desc: 'Representation and compliance support before Additional and Deputy Commissioners of GST for assessments, audits, investigations, demands, appeals, and other departmental proceedings.',
        href: '/services/gst-services/commissioner-representation',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gstat-appeals',
        title: 'GSTAT Appeals',
        desc: 'GSTAT appeal support for taxpayers challenging GST orders, demands, penalties, input tax credit disputes, and other matters before the Goods and Services Tax Appellate Tribunal.',
        href: '/services/gst-services/gstat-appeals',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-refund-application',
        title: 'GST Refund Application',
        desc: 'GST refund application services covering eligibility review, refund computation, documentation, application filing, clarification, and follow-up with GST authorities.',
        href: '/services/gst-services/gst-refund-application',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'eway-bill-preparation',
        title: 'E-Way Bill Preparation',
        desc: 'E-Way Bill preparation and compliance support for businesses, including invoice verification, transporter details, vehicle information, generation, updating, and reconciliation.',
        href: '/services/gst-services/eway-bill-preparation',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'e-invoice-generation',
        title: 'E-Invoice Generation',
        desc: 'E-Invoice generation and compliance support for eligible GST taxpayers, including invoice data verification, IRN generation, QR code compliance, and reconciliation.',
        href: '/services/gst-services/e-invoice-generation',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      },
      {
        id: 'gst-ledger-reconciliation',
        title: 'GST Ledger Reconciliation',
        desc: 'GST ledger reconciliation services to reconcile electronic cash, credit, and liability ledgers with books of account, GST returns, tax payments, and other records.',
        href: '/services/gst-services/gst-ledger-reconciliation',
        category: 'gst-services',
        categoryLabel: 'GST Services'
      }
    ]
  },
  {
    key: 'corporate-law',
    title: 'Corporate Law & Secretarial Practice',
    description: 'Company/LLP/OPC/Section 8 incorporations, MCA annual filings, director KYCs, legal deeds, and trademark filings.',
    icon: Scale,
    categoryLink: '/services/corporate-law',
    services: [
      {
        id: 'opc-registration',
        title: 'One Person Company (OPC) Registration',
        desc: 'OPC registration services covering incorporation, name reservation, documentation, MCA filings, nominee appointment, and post-incorporation compliance.',
        href: '/services/corporate-law/opc-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'private-limited-incorporation',
        title: 'Private Limited Company Incorporation',
        desc: 'Private Limited Company incorporation services covering company name, DSC and DIN, incorporation documents, MCA filing, shareholding structure, and post-incorporation compliance.',
        href: '/services/corporate-law/private-limited-incorporation',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'fpc-registration',
        title: 'Farmer Producer Company (FPC) Registration',
        desc: 'Farmer Producer Company registration services covering incorporation, member structure, documentation, MCA filing, and post-incorporation compliance for producer groups.',
        href: '/services/corporate-law/fpc-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'public-company-incorporation',
        title: 'Public Company Incorporation',
        desc: 'Public Limited Company incorporation services covering company structure, name reservation, DSC and DIN, incorporation documents, MCA filing, share capital, and post-incorporation compliance.',
        href: '/services/corporate-law/public-company-incorporation',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'section-8-registration',
        title: 'Section 8 Company Registration',
        desc: 'Section 8 Company registration services for non-profit organizations, covering incorporation, charitable objectives, documentation, MCA filing, and post-incorporation compliance.',
        href: '/services/corporate-law/section-8-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'llp-registration',
        title: 'Limited Liability Partnership (LLP) Registration',
        desc: 'LLP registration services covering name reservation, partner and designated partner documentation, LLP agreement, MCA incorporation filing, and post-registration compliance.',
        href: '/services/corporate-law/llp-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'partnership-registration',
        title: 'Partnership Firm Registration',
        desc: 'Partnership firm registration services covering partnership deed drafting, partner documentation, registration formalities, and ongoing compliance support.',
        href: '/services/corporate-law/partnership-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'startup-registration',
        title: 'Startup Registration',
        desc: 'Startup registration and recognition services covering business structure, incorporation, DPIIT recognition, documentation, application filing, and compliance guidance.',
        href: '/services/corporate-law/startup-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'darpan-registration',
        title: 'NGO DARPAN Registration',
        desc: 'NGO DARPAN registration services for NGOs, trusts, societies, and other eligible non-profit organizations, covering documentation, application filing, verification, and DARPAN ID support.',
        href: '/services/corporate-law/darpan-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'csr-certification',
        title: 'CSR Registration & Certification',
        desc: 'CSR registration and compliance support for eligible NGOs, trusts, societies, and Section 8 companies seeking to undertake CSR activities and receive CSR funding.',
        href: '/services/corporate-law/csr-certification',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'trust-registration',
        title: 'Trust Registration',
        desc: 'Charitable and public trust registration services covering trust deed drafting, trustee documentation, registration formalities, PAN, and post-registration compliance support.',
        href: '/services/corporate-law/trust-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'dpt-03-filing',
        title: 'DPT-3 Filing',
        desc: 'DPT-3 filing services for companies covering deposit returns, outstanding loans and other reportable amounts, reconciliation, documentation, and MCA filing compliance.',
        href: '/services/corporate-law/dpt-03-filing',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'dir-3-kyc',
        title: 'DIR-3 KYC Filing',
        desc: 'DIR-3 KYC filing services for directors covering KYC verification, personal details, mobile and email verification, DSC validation, and MCA filing compliance.',
        href: '/services/corporate-law/dir-3-kyc',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'auditor-appointment-resignation',
        title: 'Auditor Appointment & Resignation',
        desc: 'Support for appointment, re-appointment, resignation, and related MCA compliance of statutory auditors for companies under the Companies Act, 2013.',
        href: '/services/corporate-law/auditor-appointment-resignation',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'director-appointment-resignation',
        title: 'Director Appointment & Resignation',
        desc: 'Director appointment, resignation, and related MCA compliance services covering DIN, DSC, consent, declarations, board approvals, and statutory filings.',
        href: '/services/corporate-law/director-appointment-resignation',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'creation-of-charge',
        title: 'Creation of Charge',
        desc: 'Charge creation and MCA registration services for companies, covering charge documentation, verification, CHG-1 filing, lender coordination, and statutory compliance.',
        href: '/services/corporate-law/creation-of-charge',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'company-audit',
        title: 'Company Audit',
        desc: 'Company audit services covering financial statement review, statutory compliance, internal controls, accounting records, and reporting requirements under applicable laws.',
        href: '/services/corporate-law/company-audit',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'llp-audit',
        title: 'LLP Audit',
        desc: 'LLP audit services covering financial records, accounting statements, statutory compliance, internal controls, and audit reporting under applicable LLP requirements.',
        href: '/services/corporate-law/llp-audit',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'form-11-llp-filing',
        title: 'LLP Form 11 Filing',
        desc: 'LLP Form 11 filing services covering annual return preparation, partner and contribution details, financial information, MCA filing, and compliance support.',
        href: '/services/corporate-law/form-11-llp-filing',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'minutes-book',
        title: 'Minutes Book',
        desc: 'Minutes book and minutes drafting services for companies covering board meetings, general meetings, resolutions, statutory records, and corporate compliance documentation.',
        href: '/services/corporate-law/minutes-book',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'board-resolution',
        title: 'Board Resolution Drafting',
        desc: 'Board Resolution drafting services for companies covering corporate approvals, director decisions, banking, finance, appointments, contracts, investments, and statutory matters.',
        href: '/services/corporate-law/board-resolution',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'shareholders-resolution',
        title: 'Shareholders Resolution Drafting',
        desc: 'Shareholders resolution drafting services covering ordinary and special resolutions, member approvals, corporate transactions, appointments, alterations, and statutory matters.',
        href: '/services/corporate-law/shareholders-resolution',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'board-report',
        title: 'Board Report',
        desc: 'Board Report drafting services covering business performance, financial highlights, corporate governance, statutory disclosures, CSR, directors, and other applicable Companies Act requirements.',
        href: '/services/corporate-law/board-report',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'board-directors-report',
        title: 'Board of Directors’ Report',
        desc: 'Board of Directors’ Report drafting services covering statutory disclosures, financial performance, corporate governance, annual disclosures, and Companies Act compliance.',
        href: '/services/corporate-law/board-directors-report',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'agreements-drafting',
        title: 'Agreements Drafting',
        desc: 'Business agreement drafting services covering commercial, employment, vendor, service, partnership, confidentiality, and other corporate agreements.',
        href: '/services/corporate-law/agreements-drafting',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'trust-deed-drafting',
        title: 'Trust Deed Drafting',
        desc: 'Trust deed drafting services covering charitable objectives, trustee powers, governance, administration, asset management, and registration requirements.',
        href: '/services/corporate-law/trust-deed-drafting',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'aop-deed',
        title: 'AOP Deed Drafting',
        desc: 'Association of Persons (AOP) deed drafting services covering member rights, objectives, contributions, profit sharing, management, responsibilities, and tax provisions.',
        href: '/services/corporate-law/aop-deed',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'boi-deed',
        title: 'BOI Deed Drafting',
        desc: 'Body of Individuals (BOI) deed drafting services covering member rights, contributions, objectives, income sharing, management, responsibilities, and tax compliance.',
        href: '/services/corporate-law/boi-deed',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'huf-deed',
        title: 'HUF Deed Drafting',
        desc: 'HUF deed drafting services covering declaration of Hindu Undivided Family status, Karta and member details, HUF assets, banking, taxation, and related documentation.',
        href: '/services/corporate-law/huf-deed',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'change-in-capital',
        title: 'Change in Capital',
        desc: 'Company capital restructuring services covering increase, reduction, alteration, and reclassification of share capital with corporate approvals and MCA compliance.',
        href: '/services/corporate-law/change-in-capital',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'change-of-place',
        title: 'Change of Place of Business',
        desc: 'Support for changing a company’s registered office or place of business, covering documentation, approvals, statutory filings, verification, and corporate record updates.',
        href: '/services/corporate-law/change-of-place',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'change-of-name',
        title: 'Change of Company Name',
        desc: 'Company name change services covering name availability, approvals, shareholder resolutions, MOA amendments, MCA filings, and post-change compliance.',
        href: '/services/corporate-law/change-of-name',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'alteration-of-aoa',
        title: 'Alteration of Articles of Association',
        desc: 'Articles of Association alteration services covering legal review, drafting amendments, shareholder approval, special resolutions, MCA filings, and corporate record updates.',
        href: '/services/corporate-law/alteration-of-aoa',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'alteration-of-moa',
        title: 'Alteration of Memorandum of Association',
        desc: 'MOA alteration services covering object clause changes, registered office provisions, share capital, name changes, shareholder approvals, and MCA compliance.',
        href: '/services/corporate-law/alteration-of-moa',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'trademark-registration',
        title: 'Trademark Registration Facilitation',
        desc: 'Trademark registration facilitation services covering trademark search, application documentation, filing assistance, examination support, and registration compliance guidance.',
        href: '/services/corporate-law/trademark-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'brand-name-registration',
        title: 'Brand Name Registration Facilitation',
        desc: 'Brand name registration facilitation services covering name availability checks, trademark class selection, documentation preparation, and compliance guidance.',
        href: '/services/corporate-law/brand-name-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'logo-registration',
        title: 'Logo Registration',
        desc: 'Logo trademark registration services covering logo search, classification, application filing, examination support, objections, and registration assistance.',
        href: '/services/corporate-law/logo-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'copyright-registration',
        title: 'Copyright Registration',
        desc: 'Copyright registration services covering application preparation, filing, document review, objection handling, and registration support for eligible creative works.',
        href: '/services/corporate-law/copyright-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'patent-registration',
        title: 'Patent Registration',
        desc: 'Patent registration services covering invention assessment, patent search, specification drafting, application filing, examination, objections, and grant support.',
        href: '/services/corporate-law/patent-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'business-valuation',
        title: 'Business Valuation Services & Registered Valuer Reports',
        desc: 'Authoritative business valuation and Registered Valuer reports for startup fundraising, M&A, Angel Tax, Section 56(2)(viib), Rule 11UA, and FEMA FDI/ODI compliance.',
        href: '/services/corporate-law/business-valuation',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'xbrl-filing',
        title: 'XBRL Filing Services & MCA Compliance',
        desc: 'MCA Form AOC-4 XBRL and Form CRA-4 XBRL filing services covering taxonomy conversion, validation tool verification, and error-free pre-scrutiny filing.',
        href: '/services/corporate-law/xbrl-filing',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'iec-registration',
        title: 'Import-Export Code (IEC) Registration & DGFT Advisory',
        desc: '10-digit DGFT Import-Export Code issuance, annual KYC confirmation, ICEGATE port linking, AD Code registration, and export tax guidance.',
        href: '/services/corporate-law/iec-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'msme-registration',
        title: 'MSME & Udyam Registration (With Sec 43B(h) Advisory)',
        desc: 'Government of India Udyam MSME registration, Section 43B(h) 45-day payment compliance, CGTMSE collateral-free credit, and MSME Samadhaan dispute recovery.',
        href: '/services/corporate-law/msme-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      },
      {
        id: 'shop-act-registration',
        title: 'Shop Act Registration & Gumasta License (Maharashtra)',
        desc: 'Online Shop Act Intimation for 0-9 employees and Form F Registration Certificate for 10+ employees under Maharashtra Shops and Establishments Act 2017.',
        href: '/services/corporate-law/shop-act-registration',
        category: 'corporate-law',
        categoryLabel: 'Corporate Law'
      }
    ]
  }
];

export default function ServicesDirectory({
  allServices,
  initialCategory,
  hideCategoryTabs = false,
  breadcrumbItems = [{ label: 'Services' }],
}: ServicesDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'income-tax' | 'gst-services' | 'corporate-law'>(
    (initialCategory as any) || 'all'
  );

  // Consolidated flat array of all 80 services
  const all80FlatServices = useMemo(() => {
    return PRIMARY_PRACTICE_CATEGORIES.flatMap((cat) => cat.services);
  }, []);

  // Filtered matching services when search query is active (searches ALL 80 services across the whole firm)
  const searchMatches = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return [];

    return all80FlatServices.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.desc.toLowerCase().includes(query) ||
        s.categoryLabel.toLowerCase().includes(query)
    );
  }, [searchQuery, all80FlatServices]);

  // Categories filtered when search query is empty
  const defaultCategories = useMemo(() => {
    return PRIMARY_PRACTICE_CATEGORIES.filter((cat) => {
      if (activeTab !== 'all' && cat.key !== activeTab) return false;
      return true;
    });
  }, [activeTab]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="w-full space-y-4 sm:space-y-8">
      {/* ── BREADCRUMB & INLINE SEARCH BAR ROW (Template Colors & Clean Spacing) ── */}
      <nav aria-label="Breadcrumb" className="py-2.5 sm:py-3 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 bg-slate-50/80">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          {/* Left: Breadcrumb Items */}
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium text-slate-500">
            <Link href="/" className="hover:text-[#2251ff] transition-colors inline-flex items-center h-5">
              Home
            </Link>
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              return (
                <React.Fragment key={index}>
                  <span className="inline-flex items-center justify-center text-slate-300 w-3 h-5">
                    <ChevronRight size={12} strokeWidth={2.5} />
                  </span>
                  {isLast || !item.href ? (
                    <span className="text-[#0B1E36] font-semibold truncate max-w-[180px] sm:max-w-none inline-flex items-center h-5">
                      {item.label}
                    </span>
                  ) : (
                    <Link href={item.href} className="hover:text-[#2251ff] transition-colors truncate max-w-[150px] sm:max-w-none inline-flex items-center h-5">
                      {item.label}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Right: Inline Search Bar */}
          <div className="relative flex items-center w-full sm:w-80 md:w-96">
            <Search className="absolute left-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. Scrutiny, GST, Trust)..."
              className="w-full pl-8.5 pr-8 py-1.5 bg-white border border-slate-200 hover:border-slate-300 rounded-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2251ff]/20 focus:border-[#2251ff] shadow-2xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 p-0.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
        {/* ── CATEGORY FILTER TABS (Only shown when not actively searching) ── */}
        {!hideCategoryTabs && !isSearching && (
          <div className="w-full overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pt-1 pb-1 sm:pb-2">
            <div className="flex items-center gap-1.5 min-w-max sm:min-w-0 sm:flex-wrap sm:justify-center">
              <button
                onClick={() => setActiveTab(activeTab === 'income-tax' ? 'all' : 'income-tax')}
                className={`shrink-0 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-semibold uppercase tracking-tight sm:tracking-normal transition-all cursor-pointer active:scale-95 ${
                  activeTab === 'income-tax'
                    ? 'bg-[#2251ff] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/60'
                }`}
              >
                Income Tax
              </button>
              <button
                onClick={() => setActiveTab(activeTab === 'gst-services' ? 'all' : 'gst-services')}
                className={`shrink-0 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-semibold uppercase tracking-tight sm:tracking-normal transition-all cursor-pointer active:scale-95 ${
                  activeTab === 'gst-services'
                    ? 'bg-[#2251ff] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/60'
                }`}
              >
                GST Advisory
              </button>
              <button
                onClick={() => setActiveTab(activeTab === 'corporate-law' ? 'all' : 'corporate-law')}
                className={`shrink-0 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-semibold uppercase tracking-tight sm:tracking-normal transition-all cursor-pointer active:scale-95 ${
                  activeTab === 'corporate-law'
                    ? 'bg-[#2251ff] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/60'
                }`}
              >
                Corporate Law
              </button>
            </div>
          </div>
        )}

        {/* ── ACTIVE SEARCH RESULTS VIEW (Searches ALL 80 services directly) ── */}
        {isSearching ? (
          searchMatches.length === 0 ? (
            /* NO RESULTS FALLBACK */
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 max-w-lg mx-auto px-6">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#2251ff] flex items-center justify-center mx-auto font-bold text-lg">
                ?
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">No Matching Practice Services</h3>
              <p className="text-slate-600 text-sm">
                We couldn't find any services matching "<strong className="text-slate-900">{searchQuery}</strong>". Try searching for terms like Scrutiny, GST Audit, Trademark, OPC, Trust, or ITR.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className="px-6 py-2.5 rounded-full bg-[#2251ff] text-white text-xs font-semibold hover:bg-blue-700 transition-colors inline-block cursor-pointer"
              >
                Reset Search &amp; View All Services
              </button>
            </div>
          ) : (
            /* CONSOLIDATED 2-COLUMN GRID FOR ALL MATCHING SERVICES */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#2251ff] pb-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0B1E36]">
                    Search Results for "<span className="text-[#2251ff]">{searchQuery}</span>"
                  </h2>
                  <p className="text-slate-500 text-xs sm:text-sm font-light">
                    Found {searchMatches.length} matching practice service(s) across all 80 firm practice areas
                  </p>
                </div>
                <button
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#2251ff] hover:text-[#1a3fd4] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <span>Clear Search</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 2-COLUMN GRID OF ALL MATCHES */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 items-start">
                {/* Left Column Matches */}
                <div className="space-y-1">
                  {searchMatches
                    .filter((_, idx) => idx % 2 === 0)
                    .map((service) => (
                      <div key={service.id} className="border-b border-slate-200/90 py-3.5 transition-colors group">
                        <div className="flex items-center justify-between gap-3">
                          <Link
                            href={service.href}
                            className="text-left flex-1 focus:outline-none group cursor-pointer"
                          >
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#2251ff] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                {service.categoryLabel}
                              </span>
                            </div>
                            <h3 className="font-sans font-bold text-[#0B1E36] text-base sm:text-[17px] md:text-lg leading-snug group-hover:text-[#2251ff] transition-colors">
                              {service.title}
                            </h3>
                          </Link>

                          {/* Right Action: Direct Page Link Arrow */}
                          <Link
                            href={service.href}
                            title={`Open page for ${service.title}`}
                            className="p-1.5 rounded-full text-slate-400 hover:text-[#2251ff] hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100 shrink-0"
                          >
                            <ArrowUpRight className="w-5 h-5 stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Right Column Matches */}
                <div className="space-y-1">
                  {searchMatches
                    .filter((_, idx) => idx % 2 !== 0)
                    .map((service) => (
                      <div key={service.id} className="border-b border-slate-200/90 py-3.5 transition-colors group">
                        <div className="flex items-center justify-between gap-3">
                          <Link
                            href={service.href}
                            className="text-left flex-1 focus:outline-none group cursor-pointer"
                          >
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#2251ff] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                {service.categoryLabel}
                              </span>
                            </div>
                            <h3 className="font-sans font-bold text-[#0B1E36] text-base sm:text-[17px] md:text-lg leading-snug group-hover:text-[#2251ff] transition-colors">
                              {service.title}
                            </h3>
                          </Link>

                          {/* Right Action: Direct Page Link Arrow */}
                          <Link
                            href={service.href}
                            title={`Open page for ${service.title}`}
                            className="p-1.5 rounded-full text-slate-400 hover:text-[#2251ff] hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100 shrink-0"
                          >
                            <ArrowUpRight className="w-5 h-5 stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )
        ) : (
          /* ── STANDARD PRACTICE CATEGORIES VIEW (When not actively searching) ── */
          <div className="space-y-16">
            {defaultCategories.map((catGroup) => {
              // Split services of this category into 2 balanced columns
              const leftServices = catGroup.services.filter((_, idx) => idx % 2 === 0);
              const rightServices = catGroup.services.filter((_, idx) => idx % 2 !== 0);

              return (
                <div key={catGroup.key} className="space-y-6">
                  {/* Practice Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#2251ff] pb-3">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0B1E36]">
                        {catGroup.title}
                      </h2>
                      <p className="text-slate-500 text-xs sm:text-sm font-light">
                        {catGroup.description}
                      </p>
                    </div>
                    <Link
                      href={catGroup.categoryLink}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2251ff] hover:text-[#1a3fd4] transition-colors uppercase tracking-wider self-start sm:self-auto shrink-0"
                    >
                      <span>View Category Hub</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* 2-COLUMN GRID FOR SERVICES */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 items-start">
                    
                    {/* Left Column Services */}
                    <div className="space-y-1">
                      {leftServices.map((service) => (
                        <div key={service.id} className="border-b border-slate-200/90 py-3.5 transition-colors group">
                          <div className="flex items-center justify-between gap-3">
                            <Link
                              href={service.href}
                              className="text-left flex-1 focus:outline-none group cursor-pointer"
                            >
                              <h3 className="font-sans font-bold text-[#0B1E36] text-base sm:text-[17px] md:text-lg leading-snug group-hover:text-[#2251ff] transition-colors">
                                {service.title}
                              </h3>
                            </Link>

                            {/* Right Action: Direct Page Link Arrow */}
                            <Link
                              href={service.href}
                              title={`Open page for ${service.title}`}
                              className="p-1.5 rounded-full text-slate-400 hover:text-[#2251ff] hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100 shrink-0"
                            >
                              <ArrowUpRight className="w-5 h-5 stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Right Column Services */}
                    <div className="space-y-1">
                      {rightServices.map((service) => (
                        <div key={service.id} className="border-b border-slate-200/90 py-3.5 transition-colors group">
                          <div className="flex items-center justify-between gap-3">
                            <Link
                              href={service.href}
                              className="text-left flex-1 focus:outline-none group cursor-pointer"
                            >
                              <h3 className="font-sans font-bold text-[#0B1E36] text-base sm:text-[17px] md:text-lg leading-snug group-hover:text-[#2251ff] transition-colors">
                                {service.title}
                              </h3>
                            </Link>

                            {/* Right Action: Direct Page Link Arrow */}
                            <Link
                              href={service.href}
                              title={`Open page for ${service.title}`}
                              className="p-1.5 rounded-full text-slate-400 hover:text-[#2251ff] hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100 shrink-0"
                            >
                              <ArrowUpRight className="w-5 h-5 stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
