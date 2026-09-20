export interface IndustryDetails {
  slug: string;
  title: string;
  description: string;
  overview: string;
  challenges: string[];
  offerings: string[];
  stats: { label: string; value: string }[];
}

export const industriesData: Record<string, IndustryDetails> = {
  'manufacturing': {
    slug: 'manufacturing',
    title: 'Manufacturing',
    description: 'Optimizing cost sheets, managing supply chain GST structures, inventory controls, and statutory tax audit compliances.',
    overview: `The manufacturing sector operates capital-intensive units requiring careful management of raw material inputs, capital asset depreciation, and supply chain logistics. Key tax considerations include managing input tax credit reconciliations under GST, optimizing corporate tax rates under special regimes, and executing annual statutory audits.
    
    We help manufacturers establish robust internal financial controls, optimize working capital, structure supply-chain transactions, and maintain compliance under direct and indirect tax laws.`,
    challenges: [
      'Reconciling physical inventory with accounting records during audits.',
      'Managing cash flow blocked by inverted duty structures under GST.',
      'Adhering to depreciation rules for diverse capital machinery.',
      'Structuring vendor contracts to manage transfer pricing and input tax credit risks.'
    ],
    offerings: [
      'Statutory Audits and Internal Financial Control (IFC) reviews.',
      'GST refund processing under inverted duty structures.',
      'Fixed asset register creation and depreciation auditing.',
      'Advising on corporate tax incentives under Section 115BAB.'
    ],
    stats: [
      { label: 'Factories Audited', value: '45+' },
      { label: 'Inverted Duty Refunds Secured', value: '₹15Cr+' },
      { label: 'Fixed Asset Verifications', value: '30+' }
    ]
  },
  'healthcare-pharma': {
    slug: 'healthcare-pharma',
    title: 'Healthcare & Pharma',
    description: 'Advising on complex R&D tax incentives, drug safety compliances, hospital audits, and custom GST structures for medicines.',
    overview: `The healthcare and pharmaceutical sectors combine complex clinical research, medical operations, and regulatory standards. Key tax items include R&D expenditure tax deductions, GST exemptions on healthcare services, and managing pricing regulations on essential drugs.
    
    We guide pharmaceutical developers, hospital networks, and medical device manufacturers through tax planning, internal controls auditing, and corporate regulatory filings.`,
    challenges: [
      'Documenting and claiming R&D tax deductions under Section 35(2AB).',
      'Navigating GST rules on medical services vs commercial pharmacy sales.',
      'Adhering to strict compliance guidelines for clinical trials funding.',
      'Auditing pharmacy stock holdings and verifying drug expiry write-offs.'
    ],
    offerings: [
      'R&D expenditure certification and tax planning advisory.',
      'Statutory audits for hospitals and pharmaceutical manufacturers.',
      'GST compliance and classification advisory for healthcare services.',
      'Internal audits of procurement cycles and drug inventory controls.'
    ],
    stats: [
      { label: 'Hospitals Audited', value: '25+' },
      { label: 'R&D Units Certified', value: '12+' },
      { label: 'Pharma Portfolios Managed', value: '₹350Cr+' }
    ]
  },
  'real-estate': {
    slug: 'real-estate',
    title: 'Real Estate & Infrastructure',
    description: 'Navigating RERA account compliance, joint development agreement (JDA) tax structures, and input tax credit under GST.',
    overview: `Real estate development involves complex joint venture structures, long-term project accounting, and regulatory compliance under RERA and GST. Key financial tasks include managing cash flows under RERA escrow accounts and structuring tax-efficient Joint Development Agreements (JDAs).
    
    We provide specialized audit services, project cash flow certifications, tax advisory, and RERA compliance support for developers, builders, and infrastructure contractors.`,
    challenges: [
      'Structuring JDAs to optimize income tax liability and capital gains taxes.',
      'Ensuring that 70% of project collections are utilized for construction costs under RERA.',
      'Managing GST liability on land transfers and construction contracts.',
      'Adhering to revenue recognition standards (IND AS 115) for real estate.'
    ],
    offerings: [
      'RERA Project Cost Certifications (Forms 1, 2, and 3).',
      'Tax structuring for Joint Development Agreements (JDAs).',
      'Statutory audits and revenue recognition audits.',
      'Representations during tax scrutiny of land development transactions.'
    ],
    stats: [
      { label: 'RERA Projects Certified', value: '110+' },
      { label: 'JDA Structures Advised', value: '35+' },
      { label: 'Turnover Audited', value: '₹950Cr+' }
    ]
  },
  'startups': {
    slug: 'startups',
    title: 'Startups & Emerging Ventures',
    description: 'Guiding through DPIIT registration, fundraising valuations, ESOP plans, and early-stage company compliance.',
    overview: `Startups require advice to establish structures that support fundraising and growth. Key requirements include securing DPIIT recognition, valuing equity for funding rounds, structuring ESOPs, and maintaining initial compliance.
    
    We provide end-to-end support for startups, from business incorporation to equity structuring, valuation services, and ongoing direct and indirect tax compliance.`,
    challenges: [
      'Securing angel tax exemptions under Section 56(2)(viib).',
      'Valuing equity shares for funding rounds using regulatory methods.',
      'Structuring ESOPs to align team incentives with tax efficiency.',
      'Setting up financial reporting systems for venture capital investors.'
    ],
    offerings: [
      'Company incorporation and DPIIT startup recognition support.',
      'Equity valuation certificates for funding rounds (Form 10UA/CA).',
      'Structuring employee stock option plans (ESOPs).',
      'Outsourced CFO and bookkeeping services for early-stage startups.'
    ],
    stats: [
      { label: 'Startups Incorporated', value: '250+' },
      { label: 'Valuations Performed', value: '80+' },
      { label: 'VC Funding Rounds Supported', value: '40+' }
    ]
  },
  'ngos-trusts': {
    slug: 'ngos-trusts',
    title: 'NGOs & Charitable Trusts',
    description: 'Managing 12A/80G approvals, FCRA guidelines, trust audits, and NGO compliance reporting.',
    overview: `Charitable trusts, societies, and Section 8 companies operate under specialized tax laws designed to support non-profit activities. Key areas include obtaining and renewing tax exemptions (12A/80G) and maintaining compliance under FCRA for foreign funding.
    
    We provide audit services, tax exemption advisory, and regulatory compliance support for charitable organizations, educational institutions, and healthcare trusts.`,
    challenges: [
      'Filing renewals for 5-year registrations under Section 12AB and 80G.',
      'Maintaining compliance under FCRA for receiving and utilizing foreign donations.',
      'Ensuring that 85% of trust income is applied to charitable purposes annually.',
      'Reconciling and filing donor declarations in Form 10BD.'
    ],
    offerings: [
      'Statutory audits for public trusts and Section 8 companies.',
      'Filing applications for 12A and 80G tax registrations.',
      'FCRA registration, renewal, and annual compliance support (FC-4).',
      'Advising on compliance requirements for corporate CSR funding.'
    ],
    stats: [
      { label: 'Registered NGOs', value: '180+' },
      { label: 'Trust Audits Conducted', value: '300+' },
      { label: 'FCRA Compliances Managed', value: '50+' }
    ]
  },
  'education': {
    slug: 'education',
    title: 'Education',
    description: 'Advising on GST exemptions, university financial audits, trust governance, and tax planning for educational societies.',
    overview: `Educational institutions, including schools, universities, and vocational training centers, operate under unique tax regulations. Key considerations include claiming GST exemptions on core educational services and managing tax planning for non-profit societies.
    
    We assist educational societies and universities in managing compliance, auditing financial records, and structuring auxiliary services to manage tax liabilities.`,
    challenges: [
      'Navigating GST rules on core educational services vs auxiliary services (canteen, transport).',
      'Auditing financial records for universities with multiple campus locations.',
      'Ensuring that tuition fees collected are applied to educational purposes.',
      'Maintaining proper accounting for student scholarships and endowments.'
    ],
    offerings: [
      'Statutory audits for schools, colleges, and university boards.',
      'GST audit and classification advisory for auxiliary educational services.',
      'Internal audits of fee collections, payroll, and asset management.',
      'Support with renewals of tax exemptions under Section 10(23C).'
    ],
    stats: [
      { label: 'Institutions Audited', value: '70+' },
      { label: 'Fee Audits Conducted', value: '200+' },
      { label: 'Exemption Approvals', value: '35+' }
    ]
  },
  'hospitality': {
    slug: 'hospitality',
    title: 'Hospitality & Tourism',
    description: 'Optimizing GST rates for hotels and restaurants, auditing room revenues, and managing food and beverage cost controls.',
    overview: `The hospitality sector includes hotels, restaurants, and tour operators managing service delivery and supply chains. Key financial items include GST rate classification, food and beverage cost controls, and room revenue auditing.
    
    We help hospitality brands, luxury resorts, and food chains manage compliance, audit cash receipts, and optimize direct and indirect tax structures.`,
    challenges: [
      'Navigating GST rates on room tariffs vs food and beverage services.',
      'Auditing room revenues and booking reconciliations from travel platforms.',
      'Maintaining internal controls for high-volume cash and card transactions.',
      'Verifying food and beverage inventory levels and waste management.'
    ],
    offerings: [
      'Statutory audits and revenue audits for hotels and restaurants.',
      'GST compliance and rate classification advisory services.',
      'Internal audits of food and beverage procurement and inventory.',
      'Support with applications for tourism development incentives.'
    ],
    stats: [
      { label: 'Hotels & Resorts Audited', value: '35+' },
      { label: 'F&B Outlets Supported', value: '80+' },
      { label: 'Revenue Reconciliations', value: '₹250Cr+' }
    ]
  }
};
