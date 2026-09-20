export interface FAQItem {
  q: string;
  a: string;
  category: string;
}

export const faqData: FAQItem[] = [
  {
    category: 'Direct Taxes',
    q: 'Who needs to file an Income Tax Return (ITR) in India?',
    a: 'Anyone whose gross total income exceeds the basic exemption limit, or who meets specific conditions (foreign travel above ₹2 lakh, deposits above ₹1 crore in a current account, high electricity bills, etc.) must file an ITR, even if tax liability is nil.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the due date for income tax return filing in India for FY 2025-26?',
    a: 'For individuals and entities not requiring an audit, the due date is typically 31st July following the end of the financial year. For businesses requiring a tax audit, it\'s usually 31st October. Confirm the current year\'s date, as CBDT can extend deadlines.'
  },
  {
    category: 'Direct Taxes',
    q: 'What happens if I miss the income tax return filing deadline?',
    a: 'A belated return can still be filed under Section 139(4), but it attracts late fees under Section 234F (up to ₹5,000), interest under Section 234A, and forfeiture of certain benefits like carrying forward losses.'
  },
  {
    category: 'Direct Taxes',
    q: 'How is income tax calculated for salaried employees in India?',
    a: 'Tax is calculated on total taxable income after allowable deductions (Section 80C, 80D, HRA exemption, standard deduction) under either the old or new tax regime, whichever is more beneficial.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the difference between the old and new tax regime?',
    a: 'The old regime allows deductions and exemptions (80C, HRA, LTA, home loan interest) but has higher slab rates. The new regime offers lower rates but removes most deductions.'
  },
  {
    category: 'Direct Taxes',
    q: 'Do I need a CA to file my income tax return?',
    a: 'Simple salaried returns can often be filed independently, but a CA is recommended if you have business income, capital gains, multiple income sources, foreign assets, or want proactive tax planning.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is an income tax notice and how should I respond to it?',
    a: 'Common notices include Section 143(1) (intimation), Section 139(9) (defective return), and Section 148 (reassessment). Timely, professional response through a CA helps avoid penalties or escalation.'
  },
  {
    category: 'Direct Taxes',
    q: 'How can I save tax legally in India?',
    a: 'Legal tax-saving options include Section 80C investments (PPF, ELSS, life insurance), Section 80D health insurance, home loan interest deductions, NPS under 80CCD(1B), and HRA/LTA exemptions.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is advance tax and who needs to pay it?',
    a: 'Advance tax is income tax paid in installments during the year rather than as a lump sum. It applies to anyone with estimated tax liability exceeding ₹10,000, including freelancers and businesses.'
  },
  {
    category: 'Direct Taxes',
    q: 'Should I choose a local CA in Pune or a national accounting firm for tax planning?',
    a: 'For most SMEs and growing businesses in Pune, a local CA firm offers significant advantages: in-person availability, familiarity with Maharashtra-specific tax rules, established relationships with local IT and GST authorities, and faster response times. National firms often charge higher fees and assign junior staff to smaller clients. A local Pune CA like Rahul B. Kavale & Co. provides partner-led attention at a fraction of the cost of large national firms.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the difference between local and global tax planning for Indian businesses?',
    a: 'Local tax planning focuses on minimizing domestic tax liability under the Income Tax Act, optimizing deductions, and adhering to Indian GST and ROC laws. Global tax planning additionally addresses cross-border transactions, transfer pricing, DTAA (Double Tax Avoidance Agreements), FEMA compliance, and structuring for businesses with foreign revenue or investments. A CA firm with both domestic and international expertise can design a combined strategy.'
  },
  {
    category: 'Direct Taxes',
    q: 'Why should I hire a CA in Pune instead of filing taxes myself?',
    a: 'While simple salaried returns can be self-filed, a qualified CA in Pune adds value through proactive tax planning (reducing your outgo legally), accurate ITR filing with all applicable deductions, professional handling of tax notices and scrutiny, GST compliance management, and year-round advisory. Errors in self-filing can result in penalties, interest, and reassessments that far exceed the CA fees saved.'
  },
  {
    category: 'Direct Taxes',
    q: 'How do I choose a chartered accountant in Pune for my business?',
    a: 'Look for an ICAI-registered CA firm with verifiable credentials, relevant sector experience (manufacturing, real estate, IT/ITES, startups, trusts), transparent professional engagements, and founder-led consultation. Rahul B. Kavale & Co. has been practicing in Pune for over 8 years, offering initial consultations to assess your compliance requirements.'
  },
  {
    category: 'Direct Taxes',
    q: 'Can capital gains from property or shares be reduced through tax planning?',
    a: 'Yes, through exemptions under Sections 54, 54F, and 54EC (reinvestment in property or capital gains bonds), and by planning the holding period for long-term capital gains rates.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is Form 16 and why is it important?',
    a: 'Form 16 is a TDS certificate issued by employers detailing salary paid and tax deducted during the year. It\'s essential for accurately filing your ITR and cross-verifying figures with Form 26AS.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is Form 26AS and how do I check it?',
    a: 'Form 26AS is a consolidated tax statement showing TDS, TCS, advance tax, and self-assessment tax linked to your PAN. It can be downloaded from the Income Tax e-filing portal or via net banking.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the Annual Information Statement (AIS) and how is it different from Form 26AS?',
    a: 'AIS is a more comprehensive statement covering interest, dividends, securities transactions, foreign remittances, and more, in addition to what Form 26AS shows. Reconciling both before filing helps avoid mismatch notices.'
  },
  {
    category: 'Direct Taxes',
    q: 'How are freelancers and consultants taxed in India?',
    a: 'Freelance and consulting income is taxed as "Profits and Gains from Business or Profession." Freelancers can opt for presumptive taxation under Section 44ADA if gross receipts are within the prescribed limit, simplifying compliance.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is presumptive taxation under Section 44AD and 44ADA?',
    a: 'These sections let eligible small businesses and professionals declare income at a prescribed percentage of turnover/receipts (8%/6% under 44AD, 50% under 44ADA) without maintaining detailed books, subject to turnover limits.'
  },
  {
    category: 'Direct Taxes',
    q: 'How is rental income from property taxed in India?',
    a: 'Rental income is taxed under "Income from House Property" after deducting municipal taxes and a standard 30% deduction, plus home loan interest if applicable, regardless of actual maintenance expenses.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is TDS and how does it affect my tax filing?',
    a: 'Tax Deducted at Source is tax withheld by the payer (employer, bank, tenant, etc.) before making a payment. TDS credit reflects in Form 26AS and is adjusted against your final tax liability when filing your return.'
  },
  {
    category: 'Direct Taxes',
    q: 'How do I claim a TDS refund?',
    a: 'If TDS deducted exceeds your actual tax liability, filing your ITR triggers a refund, processed directly to your bank account after e-verification, typically within a few weeks to a couple of months.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the penalty for not linking PAN with Aadhaar?',
    a: 'An unlinked PAN becomes inoperative, leading to higher TDS/TCS deduction, inability to file returns, and processing delays — linking (with applicable late fee, if any) resolves this.'
  },
  {
    category: 'Direct Taxes',
    q: 'How are NRIs taxed on Indian income?',
    a: 'NRIs are taxed only on income earned or accrued in India (salary, rental income, capital gains, interest on NRO accounts), often with different slab rates, TDS rates, and applicable DTAA benefits.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is a DTAA and how does it help NRIs avoid double taxation?',
    a: 'A Double Taxation Avoidance Agreement between India and another country ensures income isn\'t taxed twice, either through exemption or a tax credit method, and requires forms like 10F and a Tax Residency Certificate.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is a tax audit and when does it apply to individual professionals?',
    a: 'A tax audit under Section 44AB applies to professionals whose gross receipts exceed the prescribed threshold, requiring a CA to verify books of accounts and certify compliance before ITR filing.'
  },
  {
    category: 'Direct Taxes',
    q: 'How is cryptocurrency and virtual digital asset income taxed in India?',
    a: 'Gains from crypto and other virtual digital assets are taxed at a flat 30% rate with no deduction for expenses (except cost of acquisition), plus 1% TDS on transactions above specified thresholds under Section 194S.'
  },
  {
    category: 'Direct Taxes',
    q: 'What deductions can salaried employees claim under the new tax regime?',
    a: 'The new regime allows limited deductions, primarily the standard deduction, employer\'s NPS contribution under Section 80CCD(2), and a few others, but excludes most exemptions available under the old regime.'
  },
  {
    category: 'Direct Taxes',
    q: 'How do I revise an already-filed income tax return?',
    a: 'A revised return can be filed under Section 139(5) before the end of the relevant assessment year (or completion of assessment, whichever is earlier) to correct errors or omissions in the original filing.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the process for income tax scrutiny assessment?',
    a: 'Scrutiny assessment under Section 143(3) involves detailed examination of the return by the Assessing Officer, requiring supporting documents and explanations — professional representation by a CA is highly advisable.'
  },
  {
    category: 'Direct Taxes',
    q: 'How is gratuity and leave encashment taxed on retirement?',
    a: 'Gratuity received is exempt up to specified limits under Section 10(10), and leave encashment is similarly exempt up to prescribed limits for non-government employees, with any excess taxable as salary income.'
  },
  {
    category: 'Direct Taxes',
    q: 'What are the tax implications of gifts received from relatives or friends?',
    a: 'Gifts from specified relatives are fully exempt regardless of value. Gifts from non-relatives exceeding ₹50,000 in aggregate during a year are taxable as "Income from Other Sources," with certain exceptions like wedding gifts.'
  },
  {
    category: 'Direct Taxes',
    q: 'How can senior citizens save tax in India?',
    a: 'Senior citizens enjoy a higher basic exemption limit, higher deduction limits under Section 80D for health insurance, and a higher interest income exemption under Section 80TTB compared to non-senior taxpayers.'
  },
  {
    category: 'Direct Taxes',
    q: 'What is the penalty for under-reporting or misreporting income?',
    a: 'Under Section 270A, penalties range from 50% of tax on under-reported income to 200% of tax on misreported income, in addition to the tax and interest payable, making accurate disclosure essential.'
  },
  {
    category: 'GST',
    q: 'Who is required to register for GST in India?',
    a: 'Businesses with annual turnover exceeding ₹40 lakh (₹20 lakh for services, lower for special category states) must register. Registration is also mandatory for e-commerce sellers, inter-state suppliers, and reverse-charge cases regardless of turnover.'
  },
  {
    category: 'GST',
    q: 'How long does GST registration take?',
    a: 'GST registration typically takes 7–10 working days from application, provided documents are complete and no queries are raised by the officer.'
  },
  {
    category: 'GST',
    q: 'What documents are required for GST registration?',
    a: 'Commonly required: PAN card, Aadhaar card, business address proof, bank account details, a photograph, and business constitution proof (partnership deed, incorporation certificate, or shop establishment license).'
  },
  {
    category: 'GST',
    q: 'What is the GST return filing due date for small businesses?',
    a: 'Regular taxpayers file GSTR-1 monthly (by the 11th) and GSTR-3B monthly (by the 20th); QRMP scheme taxpayers file quarterly with monthly tax payment; composition dealers file GSTR-4 annually.'
  },
  {
    category: 'GST',
    q: 'What is the Composition Scheme under GST and who can opt for it?',
    a: 'It allows small businesses with turnover up to ₹1.5 crore (₹75 lakh for special category states) to pay tax at a fixed lower rate with simplified quarterly compliance, but without input tax credit or inter-state sales.'
  },
  {
    category: 'GST',
    q: 'What happens if I don\'t file GST returns on time?',
    a: 'Late filing attracts a per-day late fee plus 18% annual interest on outstanding tax. Continued non-filing can lead to registration cancellation and blocked e-way bill generation.'
  },
  {
    category: 'GST',
    q: 'Can I claim Input Tax Credit (ITC) on all business purchases?',
    a: 'ITC can be claimed on goods/services used for business, subject to a valid tax invoice, the supplier having filed their returns, and exclusions under blocked credit categories (Section 17(5)).'
  },
  {
    category: 'GST',
    q: 'How do I cancel or surrender my GST registration?',
    a: 'File Form GST REG-16 when a business closes, changes constitution, or falls below the threshold, followed by a final return (GSTR-10).'
  },
  {
    category: 'GST',
    q: 'What is an e-way bill and when is it required?',
    a: 'An e-way bill is required for movement of goods worth more than ₹50,000, generated electronically on the GST portal for inter-state and (in most states) intra-state transport.'
  },
  {
    category: 'GST',
    q: 'Is GST applicable on professional and consulting services?',
    a: 'Yes, professional services including CA, legal, and consulting are generally taxed at 18% once turnover crosses the registration threshold.'
  },
  {
    category: 'GST',
    q: 'What is the difference between CGST, SGST, and IGST?',
    a: 'CGST and SGST are levied on intra-state supplies (split between central and state governments), while IGST is levied on inter-state supplies and imports, collected by the central government and apportioned to states.'
  },
  {
    category: 'GST',
    q: 'What is a GST HSN/SAC code and why does it matter?',
    a: 'HSN codes classify goods and SAC codes classify services for GST purposes. Correct classification determines the applicable tax rate and is mandatory on invoices above prescribed turnover thresholds.'
  },
  {
    category: 'GST',
    q: 'What is GSTR-9 and who needs to file it?',
    a: 'GSTR-9 is the annual GST return summarizing all monthly/quarterly returns filed during the year, mandatory for regular taxpayers above a specified turnover threshold, with GSTR-9C (reconciliation statement) required for larger businesses.'
  },
  {
    category: 'GST',
    q: 'What is reverse charge mechanism (RCM) under GST?',
    a: 'Under RCM, the recipient of goods/services (rather than the supplier) is liable to pay GST directly to the government — applicable to specified goods, services, and purchases from unregistered dealers in certain cases.'
  },
  {
    category: 'GST',
    q: 'Can I register for GST voluntarily even if my turnover is below the threshold?',
    a: 'Yes, voluntary GST registration is allowed and can be beneficial for claiming input tax credit, working with GST-registered clients, or building business credibility, though it brings full compliance obligations.'
  },
  {
    category: 'GST',
    q: 'What is a GST audit and when is it applicable?',
    a: 'GST audit requirements have evolved with self-certified reconciliation (GSTR-9C) for taxpayers above the prescribed turnover threshold, replacing the earlier mandatory CA-certified audit for most businesses.'
  },
  {
    category: 'GST',
    q: 'How do I correct errors in a filed GST return?',
    a: 'Errors in GSTR-1 or GSTR-3B can generally be corrected in the return of a subsequent period through amendments, since GST does not allow revising an already-filed return directly.'
  },
  {
    category: 'GST',
    q: 'What is the penalty for not registering under GST despite being liable?',
    a: 'Penalty is 10% of the tax due (minimum ₹10,000), or 100% of the tax due in cases of deliberate evasion, along with the liability to pay tax with interest from the date registration was required.'
  },
  {
    category: 'GST',
    q: 'How does GST apply to e-commerce sellers and online businesses?',
    a: 'E-commerce sellers must register for GST regardless of turnover, and e-commerce operators are required to collect TCS (Tax Collected at Source) on sales made through their platform.'
  },
  {
    category: 'GST',
    q: 'What is the QRMP scheme under GST?',
    a: 'The Quarterly Return Monthly Payment scheme allows taxpayers with turnover up to ₹5 crore to file GSTR-1 and GSTR-3B quarterly while paying tax monthly, reducing compliance frequency.'
  },
  {
    category: 'GST',
    q: 'Is GST registration required for a shop or retail store in Pune?',
    a: 'Yes, if annual turnover exceeds the applicable threshold (₹40 lakh for goods), a retail store must register for GST regardless of location, though local municipal/shop licenses are a separate requirement.'
  },
  {
    category: 'GST',
    q: 'What is a GST composition scheme for restaurants?',
    a: 'Restaurants (not serving alcohol) can opt for the composition scheme at a concessional rate on turnover, though they forgo input tax credit and cannot make inter-state outward supplies.'
  },
  {
    category: 'GST',
    q: 'Can GST registration be transferred if I sell my business?',
    a: 'GST registration is PAN-based and non-transferable; the new owner must obtain a fresh registration, while the transferor cancels their existing registration after settling final compliance.'
  },
  {
    category: 'GST',
    q: 'What is GST on export of goods and services?',
    a: 'Exports are treated as zero-rated supplies under GST — exporters can either export under a Letter of Undertaking (LUT) without paying tax, or pay IGST and claim a refund.'
  },
  {
    category: 'GST',
    q: 'How do I apply for a GST refund?',
    a: 'GST refunds (for exports, inverted duty structure, excess cash ledger balance, etc.) are filed online via Form RFD-01 with supporting documents, and are typically processed within 60 days if in order.'
  },
  {
    category: 'GST',
    q: 'What is the GST rate applicable on real estate transactions?',
    a: 'Under-construction residential property attracts GST (typically 5% for non-affordable and 1% for affordable housing without ITC), while completed/ready-to-move properties are generally outside GST scope.'
  },
  {
    category: 'GST',
    q: 'What is a Letter of Undertaking (LUT) in GST and who needs it?',
    a: 'An LUT allows exporters to supply goods or services without paying IGST upfront, subject to annual renewal on the GST portal — a practical alternative to paying tax and claiming a refund later.'
  },
  {
    category: 'GST',
    q: 'How does GST apply to freelancers and consultants providing services to clients abroad?',
    a: 'Export of services to foreign clients (with payment in convertible foreign exchange and other conditions met) qualifies as zero-rated supply, though GST registration may still be mandatory depending on turnover and RCM applicability.'
  },
  {
    category: 'Company Incorporation',
    q: 'How long does it take to register a Private Limited Company in India?',
    a: 'Through the SPICe+ integrated form, incorporation typically takes 7–15 working days, provided DSC, name approval, and documentation are completed without resubmission.'
  },
  {
    category: 'Company Incorporation',
    q: 'What are the documents required for company registration?',
    a: 'PAN and Aadhaar of all directors, address proof, photographs, registered office proof (utility bill and NOC/rent agreement), and Digital Signature Certificates (DSC) for proposed directors.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the minimum capital required to start a Private Limited Company?',
    a: 'There is no minimum paid-up capital requirement under the Companies Act, 2013 — incorporation is possible with a nominal capital, though practical business needs usually dictate more.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the difference between a Private Limited Company, LLP, and OPC?',
    a: 'A Private Limited Company suits businesses planning to raise funding and scale. An LLP suits professional/service businesses wanting limited liability with lower compliance. An OPC suits solo founders wanting a corporate structure without a co-founder.'
  },
  {
    category: 'Company Incorporation',
    q: 'How many directors are required to incorporate a company in India?',
    a: 'A Private Limited Company requires a minimum of 2 directors and 2 shareholders (can be the same individuals); a Public Limited Company requires a minimum of 3 directors.'
  },
  {
    category: 'Company Incorporation',
    q: 'What compliances are mandatory after company incorporation?',
    a: 'Opening a bank account, appointing a statutory auditor within 30 days, filing Commencement of Business (Form INC-20A) within 180 days, and maintaining statutory registers and annual filings.'
  },
  {
    category: 'Company Incorporation',
    q: 'Can a foreign national or NRI be a director in an Indian company?',
    a: 'Yes, subject to at least one director being a resident of India (meeting the minimum stay requirement in the previous financial year) under the Companies Act.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the cost of registering a Private Limited Company in India?',
    a: 'Costs vary based on authorized capital, professional fees, stamp duty (state-dependent), and DSC/DIN charges — best assessed with a customized quote based on your structure and state.'
  },
  {
    category: 'Company Incorporation',
    q: 'Do I need GST registration immediately after incorporating a company?',
    a: 'Not necessarily — GST registration is mandatory only once turnover crosses the threshold, unless your business model (e-commerce, inter-state supply) requires it from day one.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the annual compliance cost for a Private Limited Company?',
    a: 'Typically includes statutory audit, income tax return filing, ROC annual filings (AOC-4, MGT-7A), and board meeting/minutes maintenance — costs vary by company size and transaction volume.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the process to register a One Person Company (OPC) in India?',
    a: 'OPC registration follows the SPICe+ process with a single director/shareholder and a mandatory nominee, suited to solo entrepreneurs wanting limited liability without a co-founder.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the difference between a Public Limited Company and a Private Limited Company?',
    a: 'A Public Limited Company can raise capital from the public and requires a minimum of 3 directors and 7 shareholders with no cap on maximum shareholders, while a Private Limited Company restricts share transfer and caps shareholders at 200.'
  },
  {
    category: 'Company Incorporation',
    q: 'How do I register a Limited Liability Partnership (LLP) in India?',
    a: 'LLP registration involves obtaining DPIN/DSC for partners, name reservation via RUN-LLP, filing incorporation documents (FiLLiP), and executing an LLP agreement within 30 days of incorporation.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is DIN (Director Identification Number) and how is it obtained?',
    a: 'DIN is a unique identification number required for anyone to be appointed as a director, obtained automatically through the SPICe+ incorporation form for new companies or via Form DIR-3 for existing companies.'
  },
  {
    category: 'Company Incorporation',
    q: 'Can I convert my proprietorship or partnership firm into a Private Limited Company?',
    a: 'Yes, conversion is possible under the Companies Act provisions, involving asset/liability transfer, shareholder agreements, and ROC filings, and can offer benefits like limited liability and easier fundraising.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is a Digital Signature Certificate (DSC) and why is it needed for incorporation?',
    a: 'A DSC is an encrypted digital key used to sign incorporation forms and other regulatory filings electronically, mandatory for all proposed directors and subscribers during company registration.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is MOA and AOA in company incorporation?',
    a: 'The Memorandum of Association (MOA) defines a company\'s objectives and scope of operations, while the Articles of Association (AOA) lay out internal governance rules — both are filed during incorporation.'
  },
  {
    category: 'Company Incorporation',
    q: 'How do I choose and reserve a company name in India?',
    a: 'A unique name can be reserved via the RUN (Reserve Unique Name) service or as part of the SPICe+ form, subject to it not being identical/similar to an existing company, trademark, or prohibited under naming guidelines.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the process for winding up or closing a Private Limited Company?',
    a: 'Closure can be done via the Fast Track Exit (FTE) scheme under Section 248 for defunct companies with no liabilities, or through formal voluntary liquidation for companies with assets/liabilities to settle.'
  },
  {
    category: 'Company Incorporation',
    q: 'Can a company be incorporated with a residential address as the registered office?',
    a: 'Yes, a residential address can serve as the registered office at incorporation, provided proper address proof and a No Objection Certificate (NOC) from the owner are submitted.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is Udyam Registration and is it required alongside company incorporation?',
    a: 'Udyam Registration is the MSME registration that provides benefits like collateral-free loans, tax rebates, and priority in government tenders — recommended for eligible small businesses in addition to (not instead of) company incorporation.'
  },
  {
    category: 'Company Incorporation',
    q: 'What are the compliance requirements for a startup registered under Startup India?',
    a: 'Startup India recognition offers tax exemptions (Section 80-IAC, Angel Tax relief) and easier compliance, but the entity must still fulfil regular incorporation, ROC filing, and tax obligations alongside DPIIT recognition norms.'
  },
  {
    category: 'Company Incorporation',
    q: 'How do I add or remove a director from a company after incorporation?',
    a: 'Adding a director requires board/shareholder approval and filing Form DIR-12 with the ROC; removal follows similar board resolution and filing procedures, subject to provisions in the Companies Act and AOA.'
  },
  {
    category: 'Company Incorporation',
    q: 'What is the difference between authorized capital and paid-up capital?',
    a: 'Authorized capital is the maximum share capital a company is permitted to issue as per its MOA, while paid-up capital is the actual amount received from shareholders against issued shares — paid-up capital cannot exceed authorized capital.'
  },
  {
    category: 'Financial Audits',
    q: 'Is a statutory audit mandatory for all companies in India?',
    a: 'Yes, every company registered under the Companies Act, 2013 — regardless of turnover or profit — must undergo a statutory audit by a practicing Chartered Accountant every financial year.'
  },
  {
    category: 'Financial Audits',
    q: 'What is the turnover limit for tax audit under Section 44AB?',
    a: 'Mandatory for businesses with turnover exceeding ₹1 crore (₹10 crore if cash transactions are under 5%) and for professionals with gross receipts exceeding ₹50 lakh, subject to prevailing thresholds.'
  },
  {
    category: 'Financial Audits',
    q: 'What is the difference between statutory audit, tax audit, and internal audit?',
    a: 'A statutory audit examines compliance with the Companies Act and is mandatory for all companies. A tax audit verifies compliance with Income Tax Act provisions. An internal audit is a voluntary review of internal controls and operational efficiency.'
  },
  {
    category: 'Financial Audits',
    q: 'What documents are needed for a financial audit?',
    a: 'Bank statements, purchase/sales invoices, ledger books, fixed asset register, previous year\'s financial statements, GST returns, TDS returns, and supporting vouchers for major transactions.'
  },
  {
    category: 'Financial Audits',
    q: 'What is the due date for statutory audit and tax audit filing?',
    a: 'Tax audit reports are generally due by 30th September (for non-transfer pricing cases), with audited financials required before ITR filing shortly after under Section 44AB timelines.'
  },
  {
    category: 'Financial Audits',
    q: 'What happens if a company fails to get its accounts audited?',
    a: 'Penalties under the Companies Act (for statutory audit) and under Section 271B of the Income Tax Act for tax audit default (0.5% of turnover or ₹1.5 lakh, whichever is lower), plus potential prosecution in serious cases.'
  },
  {
    category: 'Financial Audits',
    q: 'Do small businesses and proprietorships need an audit?',
    a: 'Only if they cross the turnover/receipt thresholds under Section 44AB, or if required under other laws (loan covenants, FCRA, or specific regulatory requirements).'
  },
  {
    category: 'Financial Audits',
    q: 'How does a CA help during a statutory or tax audit?',
    a: 'Verifying books of accounts, ensuring compliance with accounting standards and tax laws, identifying discrepancies before they become notices, preparing the audit report, and advising on corrective action.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a stock audit and when is it required?',
    a: 'A stock audit verifies physical inventory against book records, commonly required by banks for businesses with cash credit or working capital loans, or periodically for internal control purposes.'
  },
  {
    category: 'Financial Audits',
    q: 'Can audited financial statements help in getting business loans?',
    a: 'Yes, audited financials build credibility with banks/NBFCs, are often mandatory for loan sanctioning, and demonstrate financial discipline that can improve loan terms and approval speed.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a limited review and how is it different from a statutory audit?',
    a: 'A limited review is a less extensive examination (mainly analytical procedures and inquiries) typically required for quarterly financial results of listed companies, unlike the full-scope statutory annual audit.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a concurrent audit and who typically requires it?',
    a: 'A concurrent audit is a near real-time, ongoing examination of transactions as they occur, commonly mandated for banks and financial institutions to ensure regulatory compliance and early error detection.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a forensic audit and when is it needed?',
    a: 'A forensic audit investigates financial records for evidence of fraud, misappropriation, or financial irregularities, often commissioned during disputes, suspected fraud, or as required by lenders/regulators.'
  },
  {
    category: 'Financial Audits',
    q: 'What is the role of an internal auditor versus a statutory auditor?',
    a: 'An internal auditor (who can be an employee or external professional) reviews processes and controls on an ongoing basis to improve efficiency, while the statutory auditor is an independent external CA who certifies the annual financial statements.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a management audit and how can it benefit my business?',
    a: 'A management audit evaluates the efficiency and effectiveness of management processes and decision-making, helping identify operational bottlenecks and improve overall business performance beyond pure financial compliance.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a due diligence audit and when is it conducted?',
    a: 'A due diligence audit is a detailed financial, legal, and operational review conducted before mergers, acquisitions, investments, or major business transactions to assess risks and validate financial claims.'
  },
  {
    category: 'Financial Audits',
    q: 'How often should a company conduct an internal audit?',
    a: 'Frequency depends on company size, risk profile, and regulatory requirements — larger companies mandated under the Companies Act typically conduct internal audits quarterly, while others may opt for half-yearly or annual reviews.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a compliance audit and why does it matter for regulated businesses?',
    a: 'A compliance audit checks adherence to specific laws, regulations, or industry standards (labour laws, environmental norms, sector-specific regulations), helping businesses avoid penalties and reputational risk.'
  },
  {
    category: 'Financial Audits',
    q: 'What are the qualifications and disqualifications for appointment as a company auditor?',
    a: 'Only a practicing Chartered Accountant (or firm) can be appointed as statutory auditor; disqualifications include having a business relationship with the company, holding company securities, or being indebted to the company beyond prescribed limits.'
  },
  {
    category: 'Financial Audits',
    q: 'How is an auditor appointed and can they be removed before their term ends?',
    a: 'The first auditor is appointed by the Board within 30 days of incorporation; subsequent auditors are appointed by shareholders at the AGM for a 5-year term, and removal before term-end requires special resolution and Central Government approval.'
  },
  {
    category: 'Financial Audits',
    q: 'What is a qualified audit report and what does it mean for a business?',
    a: 'A qualified report means the auditor has flagged specific reservations or exceptions regarding the financial statements, which can affect lender confidence, investor perception, and regulatory scrutiny — timely rectification is advisable.'
  },
  {
    category: 'Financial Audits',
    q: 'What is the cost of a statutory audit for a small or mid-sized company?',
    a: 'Audit fees depend on company turnover, transaction volume, complexity of operations, and industry — a customized quote based on your company\'s specific financials is the most accurate way to estimate cost.'
  },
  {
    category: 'Direct Taxes',
    q: 'Which CA firm in Pune handles Income Tax scrutiny assessments and CIT(A) appeals?',
    a: 'Rahul B. Kavale & Co. is a leading Chartered Accountancy firm in Prabhat Road, Pune specializing in Income Tax scrutiny representations, Section 148 reassessment notices, and appeals before the Commissioner of Income Tax (Appeals) and ITAT tribunal.'
  },
  {
    category: 'Company Incorporation',
    q: 'What are the ROC compliance requirements for Pune-based startups and IT enterprises?',
    a: 'Pune-based Private Limited companies and LLPs must complete annual MCA filings (Form AOC-4, MGT-7/7A), Director KYC (DIR-3 KYC), statutory auditor appointment (ADT-1), and board meeting documentation in accordance with Companies Act provisions.'
  },
  {
    category: 'Direct Taxes',
    q: 'How is rental property income taxed for property owners in Pune and Maharashtra?',
    a: 'Rental income from residential or commercial properties in Pune is taxed under "Income from House Property" after deducting paid municipal taxes and a standard 30% deduction, plus allowable home loan interest deductions under Section 24(b).'
  },
  {
    category: 'GST',
    q: 'Is GST registration mandatory for a retail shop, service provider, or IT export firm in Pune?',
    a: 'GST registration is mandatory for goods suppliers in Pune exceeding ₹40 Lakhs turnover (₹20 Lakhs for services). For IT exporters or cross-border service providers, GST registration is required regardless of turnover to claim LUT zero-rated export benefits.'
  }
];
