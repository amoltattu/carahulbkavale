'use client';

import React from 'react';
import Breadcrumb from '@/components/Breadcrumb';

const sections = [
  {
    num: '1',
    title: 'Acceptance of Terms',
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        By using this Website or engaging our services, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions, our Privacy Policy, and any additional engagement letters or service agreements entered into between you and the Firm. We reserve the right to modify these Terms at any time without prior notice. Your continued use of the Website or services constitutes acceptance of the revised Terms.
      </p>
    ),
  },
  {
    num: '2',
    title: 'Professional Services',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">2.1 General Information</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">
            The information provided on this Website is for <strong>general informational purposes only</strong> and does not constitute legal, tax, accounting, financial, investment, or professional advice. Content on the Website should not be relied upon as a substitute for professional consultation tailored to your specific circumstances.
          </p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">2.2 Scope of Services</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Rahul B. Kavale &amp; Co. provides professional services in the following areas:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li><strong>Income Tax Practice:</strong> Tax planning, assessments, statutory audits, return filing, registrations (PAN, TAN, 12A, 80G), international and NRI taxation.</li>
            <li><strong>GST Advisory:</strong> Registration, return filing, audits, scrutiny representation, refund applications, and reconciliations.</li>
            <li><strong>Corporate Law &amp; Secretariat:</strong> Company/LLP incorporation, annual compliance, ROC filings, corporate drafting, trademark and copyright services.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">2.3 Professional Standards</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">All services are rendered in accordance with:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>The Chartered Accountants Act, 1949 and regulations framed by the <strong>Institute of Chartered Accountants of India (ICAI)</strong></li>
            <li>Applicable provisions of the Income Tax Act, 1961, GST Act, 2017, Companies Act, 2013, and other relevant statutes</li>
            <li>Professional ethics, standards, and guidelines issued by ICAI from time to time</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    num: '3',
    title: 'Engagement of Services',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">3.1 Client Relationship</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">A professional client relationship is established <strong>only upon</strong>:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Mutual agreement on the scope of work</li>
            <li>Execution of a formal <strong>Engagement Letter</strong></li>
            <li>Compliance with applicable KYC, AML, and professional regulatory requirements</li>
            <li>Receipt of agreed professional fees or advance, where applicable</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">3.2 No Implied Relationship</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">
            Submitting a contact form, inquiry, email, WhatsApp message, or visiting our office <strong>does not</strong> create a client-professional relationship or any obligation on the part of the Firm.
          </p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">3.3 Engagement Letter</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Each engagement will be governed by a separate Engagement Letter that outlines:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Scope and objectives of the engagement</li>
            <li>Responsibilities of the Firm and the Client</li>
            <li>Professional fees and payment terms</li>
            <li>Limitations and deliverables</li>
          </ul>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">In case of conflict between these Terms and an Engagement Letter, the Engagement Letter shall prevail.</p>
        </div>
      </div>
    ),
  },
  {
    num: '4',
    title: 'User Responsibilities',
    content: (
      <ul className="list-disc pl-5 space-y-1.5 mt-2 text-slate-600 text-xs sm:text-sm">
        <li>Provide accurate, complete, and truthful information</li>
        <li>Use the Website for lawful purposes only</li>
        <li>Not attempt unauthorized access to the Website&apos;s servers, systems, or networks</li>
        <li>Not upload, transmit, or distribute malicious code, viruses, or harmful content</li>
        <li>Not scrape, crawl, or use automated tools to extract data from the Website without prior written consent</li>
        <li>Not impersonate any person or entity or misrepresent affiliation</li>
      </ul>
    ),
  },
  {
    num: '5',
    title: 'Client Obligations',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">5.1 Disclosure of Information</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Provide complete, accurate, and timely financial records, documents, and information necessary for the engagement</li>
            <li>Disclose all material facts, transactions, and circumstances relevant to the services being provided</li>
            <li>Promptly inform the Firm of any changes in business operations, ownership, or tax status</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">5.2 Accuracy and Completeness</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>The Client is solely responsible for the accuracy, completeness, and authenticity of all information, documents, and data provided to the Firm</li>
            <li>The Firm relies on client-provided information and is not responsible for errors, omissions, or misrepresentations</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">5.3 Compliance</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Comply with all applicable laws, regulations, and statutory requirements</li>
            <li>Obtain necessary approvals, authorizations, and board resolutions where required</li>
            <li>Maintain proper books of accounts and records as per applicable laws</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">5.4 Cooperation</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Cooperate fully with the Firm during the course of the engagement</li>
            <li>Respond to queries and requests for information in a timely manner</li>
            <li>Provide access to relevant personnel, records, and systems as needed</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    num: '6',
    title: 'Fees and Payment Terms',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">6.1 Fee Structure</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Professional fees are determined based on:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Complexity and scope of the engagement</li>
            <li>Time and expertise required</li>
            <li>Regulatory requirements and deadlines</li>
            <li>Value delivered to the Client</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">6.2 Payment Terms</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Fees and payment schedules will be outlined in the Engagement Letter</li>
            <li>Invoices are payable within the time specified (typically 7–15 days from invoice date)</li>
            <li>Late payments may attract interest at 18% per annum or as per applicable law</li>
            <li>The Firm reserves the right to suspend or terminate services for non-payment</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">6.3 Out-of-Pocket Expenses</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Unless otherwise agreed, government fees, stamp duty, travel expenses, and other out-of-pocket expenses are billed separately and reimbursed by the Client.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">6.4 Refund Policy</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Professional fees are generally non-refundable once services have commenced. Any refund, if applicable, will be determined based on work completed and mutually agreed upon.</p>
        </div>
      </div>
    ),
  },
  {
    num: '7',
    title: 'Confidentiality',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">7.1 Firm&apos;s Obligations</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Firm shall maintain strict confidentiality regarding:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>All client information, financial data, business strategies, and trade secrets</li>
            <li>Documents, records, and communications received during the engagement</li>
            <li>Information marked as confidential or that should reasonably be understood as confidential</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">7.2 Exceptions</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Confidentiality obligations do not apply to information that:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Is or becomes publicly available through no fault of the Firm</li>
            <li>Was already known to the Firm prior to the engagement</li>
            <li>Is required to be disclosed by law, regulation, or court order (with prior notice to the Client where possible)</li>
            <li>Is disclosed with the Client&apos;s prior written consent</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">7.3 Client Confidentiality</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Client agrees to keep confidential all advice, reports, and communications provided by the Firm, except as required by law or for legitimate business purposes.</p>
        </div>
      </div>
    ),
  },
  {
    num: '8',
    title: 'Limitation of Liability',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">8.1 General Disclaimer</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>The Firm makes <strong>no warranties or representations</strong>, express or implied, regarding the completeness, accuracy, reliability, or suitability of Website content</li>
            <li>Services are provided on an &quot;as is&quot; and &quot;as available&quot; basis</li>
            <li>The Firm does not guarantee specific outcomes, tax savings, or regulatory approvals</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">8.2 Limitation of Damages</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1"><strong>Rahul B. Kavale &amp; Co. shall not be liable</strong> for any direct, indirect, incidental, special, consequential, or punitive damages arising from:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Use of the Website or reliance on its content</li>
            <li>Professional services rendered, except in cases of gross negligence or willful misconduct</li>
            <li>Loss of profits, business interruption, or loss of data</li>
            <li>Errors or omissions in tax filings or compliance due to incomplete or inaccurate client information</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">8.3 Liability Cap</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">In no event shall the Firm&apos;s total aggregate liability exceed the <strong>professional fees actually paid</strong> by the Client for the specific engagement giving rise to the claim.</p>
        </div>
      </div>
    ),
  },
  {
    num: '9',
    title: 'Intellectual Property Rights',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">9.1 Ownership</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>All content on the Website (text, graphics, logos, images, software) is the property of Rahul B. Kavale &amp; Co. and is protected by Indian and international copyright laws</li>
            <li>Reports, advice, and deliverables prepared for the Client remain the intellectual property of the Client upon full payment of fees</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">9.2 Restrictions</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Users may not:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Reproduce, distribute, modify, or create derivative works without prior written permission</li>
            <li>Use Website content for commercial purposes</li>
            <li>Remove or alter copyright, trademark, or other proprietary notices</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    num: '10',
    title: 'Third-Party Links and Services',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">10.1 External Links</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Website may contain links to third-party websites (e.g., Income Tax Department, MCA, GST Portal). The Firm:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Does not endorse or control third-party content</li>
            <li>Is not responsible for the accuracy, reliability, or availability of external websites</li>
            <li>Disclaims all liability for any loss or damage arising from use of third-party sites</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">10.2 Government Portals</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Services involving filing on government portals (ITR, GST, MCA) are subject to availability of government systems, processing times, and changes in laws. The Firm is not responsible for delays or rejections caused by government systems.</p>
        </div>
      </div>
    ),
  },
  {
    num: '11',
    title: 'Indemnification',
    content: (
      <div className="mt-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">You agree to <strong>indemnify, defend, and hold harmless</strong> Rahul B. Kavale &amp; Co., its partners, employees, and agents from and against any claims, liabilities, damages, losses, costs, and expenses arising from:</p>
        <ul className="list-disc pl-5 space-y-1.5 mt-2 text-slate-600 text-xs sm:text-sm">
          <li>Your breach of these Terms</li>
          <li>Your violation of any law or regulation</li>
          <li>Your provision of inaccurate, incomplete, or misleading information</li>
          <li>Any unauthorized use of the Website or services</li>
          <li>Disputes with third parties arising from your business activities</li>
        </ul>
      </div>
    ),
  },
  {
    num: '12',
    title: 'Termination',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">12.1 Termination by Client</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Client may terminate the engagement at any time by providing written notice, subject to payment of all outstanding fees and settlement of any out-of-pocket expenses incurred.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">12.2 Termination by Firm</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Firm may terminate or suspend services for non-payment, failure to provide required information, breach of these Terms, or if continued engagement would violate professional ethics.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">12.3 Post-Termination</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Upon termination, the Client remains liable for all fees incurred. The Firm will hand over client documents upon settlement of dues. Confidentiality obligations survive termination.</p>
        </div>
      </div>
    ),
  },
  {
    num: '13',
    title: 'Governing Law and Jurisdiction',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">13.1 Governing Law</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">These Terms shall be governed by and construed in accordance with the <strong>laws of India</strong>, without regard to conflict of law principles.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">13.2 Jurisdiction</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">Any disputes shall be subject to the <strong>exclusive jurisdiction of the courts in Pune, Maharashtra, India</strong>.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">13.3 Dispute Resolution</h3>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li>Parties shall first attempt to resolve disputes amicably through good-faith negotiation</li>
            <li>If unresolved within 30 days, disputes may be referred to mediation or arbitration in Pune</li>
            <li>Nothing in these Terms shall prevent the Firm from seeking injunctive relief or recovering unpaid fees in any competent court</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    num: '14',
    title: 'Professional Ethics and Compliance',
    content: (
      <div className="space-y-3 mt-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">14.1 ICAI Standards</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Firm adheres to the Code of Ethics and Professional Standards issued by ICAI, including independence and objectivity, professional competence and due care, confidentiality, and professional behavior.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">14.2 Anti-Money Laundering (AML)</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Firm complies with applicable AML and KYC requirements. Clients may be required to provide identification documents and undergo verification procedures.</p>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">14.3 Conflict of Interest</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">The Firm shall disclose any actual or potential conflicts of interest and take appropriate steps to manage or decline engagements where conflicts cannot be adequately managed.</p>
        </div>
      </div>
    ),
  },
  {
    num: '15',
    title: 'Force Majeure',
    content: (
      <div className="mt-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">The Firm shall not be liable for any failure or delay in performance due to circumstances beyond its reasonable control, including but not limited to:</p>
        <ul className="list-disc pl-5 space-y-1.5 mt-2 text-slate-600 text-xs sm:text-sm">
          <li>Natural disasters, pandemics, or epidemics</li>
          <li>Government actions, regulations, or lockdowns</li>
          <li>Strikes, labor disputes, or civil unrest</li>
          <li>Internet outages, cyberattacks, or technical failures</li>
          <li>Changes in laws or regulations</li>
        </ul>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">In such events, the Firm will make reasonable efforts to resume services and communicate with affected clients.</p>
      </div>
    ),
  },
  {
    num: '16',
    title: 'Modifications to Terms',
    content: (
      <div className="mt-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">We reserve the right to update or modify these Terms at any time without prior notice. Material changes will be communicated via:</p>
        <ul className="list-disc pl-5 space-y-1.5 mt-2 text-slate-600 text-xs sm:text-sm">
          <li>A prominent notice on the Website</li>
          <li>Email to registered clients (where applicable)</li>
          <li>Updated &quot;Last Updated&quot; date at the top of this page</li>
        </ul>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">Your continued use of the Website or services after changes constitutes acceptance of the revised Terms.</p>
      </div>
    ),
  },
  {
    num: '17',
    title: 'Severability',
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect. The invalid provision shall be modified to the minimum extent necessary to make it valid and enforceable.
      </p>
    ),
  },
  {
    num: '18',
    title: 'Entire Agreement',
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        These Terms, together with any Engagement Letter and Privacy Policy, constitute the <strong>entire agreement</strong> between you and Rahul B. Kavale &amp; Co. regarding the use of the Website and professional services. They supersede all prior agreements, understandings, and representations, whether oral or written.
      </p>
    ),
  },
  {
    num: '19',
    title: 'Waiver',
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        The failure of the Firm to enforce any right or provision of these Terms shall not constitute a waiver of that right or provision. Any waiver must be in writing and signed by an authorized representative of the Firm.
      </p>
    ),
  },
  {
    num: '20',
    title: 'Contact Information',
    content: (
      <div className="mt-3 p-5 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5 text-slate-700 text-xs sm:text-sm">
        <p className="font-bold text-primary-dark text-sm">Rahul B. Kavale &amp; Co.</p>
        <p><strong className="text-slate-900">Email:</strong> carahulbkavaleandco21@gmail.com</p>
        <p><strong className="text-slate-900">Phone:</strong> +91 70213 49102</p>
        <p><strong className="text-slate-900">Address:</strong> Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opposite Lane No. 6, Beside Laxman Hotel, Prabhat Road, Pune – 411004, Maharashtra, India.</p>
      </div>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="bg-white min-h-screen text-slate-800">
      {/* Banner */}
      <section className="bg-[#0B1E36] text-white pt-36 pb-20 border-b border-white/15 relative overflow-hidden">
        {/* Blue Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/25 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif text-white leading-tight">
                Terms of <span className="italic font-light text-[#2251ff]">Service</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                Please read these terms carefully before accessing or using our <span className="font-semibold text-white">professional services and resources.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'Terms of Service' }]} />

      {/* Content Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{ maxWidth: '56rem', marginLeft: 0, marginRight: 'auto' }}>
          {/* Intro */}
          <div className="mb-8 space-y-2">
            <p className="text-slate-500 text-xs"><strong>Last Updated:</strong> August 13, 2026</p>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              Welcome to <strong>Rahul B. Kavale &amp; Co.</strong> (&quot;the Firm,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By accessing or using our website or engaging our professional services, you (&quot;the Client,&quot; &quot;User,&quot; or &quot;you&quot;) agree to comply with and be bound by the following Terms and Conditions. Please read them carefully. If you do not agree to these terms, do not use our Website or engage our services.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((sec) => (
              <div key={sec.num} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                <h2 className="text-base md:text-lg font-bold font-serif text-primary-dark flex items-baseline gap-2">
                  <span className="text-accent font-sans text-sm md:text-base font-bold">{sec.num}.</span>
                  {sec.title}
                </h2>
                {sec.content}
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-10 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              <strong className="text-amber-800">Disclaimer:</strong> Nothing on this Website or in these Terms constitutes an offer to provide services or creates an accountant-client relationship. Professional services are rendered only pursuant to a signed Engagement Letter.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
