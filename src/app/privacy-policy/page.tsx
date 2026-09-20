'use client';

import React from 'react';
import Breadcrumb from '@/components/Breadcrumb';

const sections = [
  {
    num: '1',
    title: 'Information We Collect',
    content: (
      <div className="space-y-3 mt-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          We collect information in two primary ways: information you provide directly to us, and information collected automatically when you interact with our Website.
        </p>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">1.1 Information You Provide to Us</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">When you fill out a contact form, book a consultation, or engage our services, we may collect:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li><strong>Contact Details:</strong> Name, email address, phone number, WhatsApp number, and mailing address.</li>
            <li><strong>Business Information:</strong> Company name, business structure, industry, and website.</li>
            <li><strong>Financial &amp; Tax Information (For Clients Only):</strong> PAN, Aadhaar, GSTIN, TAN, bank details, financial statements, tax returns, and other sensitive personal data or financial records necessary to perform our accounting, auditing, and advisory services.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-slate-700">1.2 Information Collected Automatically</h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">When you browse our Website, we may automatically collect certain technical information to help us improve our services and user experience:</p>
          <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-600 text-xs sm:text-sm">
            <li><strong>Device and Usage Data:</strong> IP address, browser type, operating system, device identifiers, referring URLs, and pages viewed.</li>
            <li><strong>Log Data:</strong> Access times, error logs, and interaction data with our Website.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    num: '2',
    title: 'How We Use Your Information',
    content: (
      <div className="mt-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">We use the collected information for the following purposes:</p>
        <ul className="list-disc pl-5 space-y-1.5 mt-2 text-slate-600 text-xs sm:text-sm">
          <li><strong>To Provide Professional Services:</strong> To prepare tax returns, conduct audits, file statutory compliances, and provide financial advisory.</li>
          <li><strong>To Communicate:</strong> To respond to your inquiries, send appointment reminders, provide updates on your engagement, and share relevant newsletters or tax alerts (with your consent).</li>
          <li><strong>To Comply with Legal Obligations:</strong> To fulfill our statutory duties under the Income Tax Act, GST Act, Companies Act, and regulations mandated by the Institute of Chartered Accountants of India (ICAI).</li>
          <li><strong>To Improve Our Website:</strong> To analyze Website traffic, troubleshoot technical issues, and enhance user experience.</li>
          <li><strong>Security and Fraud Prevention:</strong> To protect our Firm, clients, and Website from unauthorized access, misuse, or illegal activities.</li>
        </ul>
      </div>
    ),
  },
  {
    num: '3',
    title: 'Sharing and Disclosure of Information',
    content: (
      <div className="mt-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">We respect your privacy and <strong>do not sell, trade, or rent</strong> your personal information to third parties. We may share your data only in the following circumstances:</p>
        <ul className="list-disc pl-5 space-y-1.5 mt-2 text-slate-600 text-xs sm:text-sm">
          <li><strong>Government and Regulatory Authorities:</strong> We are legally required to share your financial and tax data with authorities such as the Income Tax Department, GST Network (GSTN), Ministry of Corporate Affairs (MCA), and other statutory bodies to file returns and compliances on your behalf.</li>
          <li><strong>Service Providers:</strong> We may share data with trusted third-party vendors who assist us in operating our Website, processing payments, or providing cloud storage (e.g., secure accounting software providers). These parties are bound by strict confidentiality agreements.</li>
          <li><strong>Professional Reviewers:</strong> As required by ICAI, your engagement data may be subject to peer review or quality review by authorized technical reviewers, who are also bound by strict confidentiality.</li>
          <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law, court order, or governmental regulation, or to protect the rights, property, or safety of the Firm, our clients, or the public.</li>
        </ul>
      </div>
    ),
  },
  {
    num: '4',
    title: 'Data Security',
    content: (
      <div className="mt-2 space-y-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          We implement <strong>reasonable security practices and procedures</strong> (as mandated under Section 43A of the Information Technology Act, 2000) to protect your information from unauthorized access, disclosure, alteration, or destruction.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs sm:text-sm">
          <li><strong>Encryption:</strong> Sensitive data transmitted via our Website (such as contact forms) is encrypted using SSL/TLS technology.</li>
          <li><strong>Access Controls:</strong> Access to client financial data is strictly limited to authorized partners and employees of the Firm who need the information to perform their specific job duties.</li>
          <li><strong>Secure Storage:</strong> Physical documents are kept in locked, secure facilities, and digital records are stored on secure, password-protected, and encrypted servers.</li>
        </ul>
        <p className="text-slate-500 text-xs leading-relaxed italic mt-2">
          Note: While we strive to use commercially acceptable means to protect your data, no method of transmission over the Internet or method of electronic storage is 100% secure.
        </p>
      </div>
    ),
  },
  {
    num: '5',
    title: 'Data Retention',
    content: (
      <div className="mt-2 space-y-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          We retain your personal and financial information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, or as required by law.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs sm:text-sm">
          <li><strong>Tax and Audit Records:</strong> Under Indian tax and corporate laws, we are generally required to retain financial records and working papers for a minimum of <strong>8 years</strong> (or longer depending on ongoing assessments or litigation).</li>
          <li><strong>Website Inquiries:</strong> If you submit a contact form but do not become a client, we may retain your contact details for up to 12 months for follow-up purposes, after which they will be deleted unless you request otherwise.</li>
        </ul>
      </div>
    ),
  },
  {
    num: '6',
    title: 'Cookies and Tracking Technologies',
    content: (
      <div className="mt-2 space-y-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          Our Website may use &quot;cookies&quot; to enhance your experience. Cookies are small text files placed on your device to help us analyze web traffic and tailor the Website to your preferences.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs sm:text-sm">
          <li>You can choose to accept or decline cookies through your browser settings. Declining cookies may prevent you from taking full advantage of the Website.</li>
          <li>We do not use cookies to track your personal browsing habits outside of our Website.</li>
        </ul>
      </div>
    ),
  },
  {
    num: '7',
    title: 'Third-Party Links',
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        Our Website may contain links to external websites, such as the Income Tax Portal, MCA Portal, or other resources. Please note that we have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites. We advise you to review the privacy policy of every site you visit.
      </p>
    ),
  },
  {
    num: '8',
    title: 'Your Rights Regarding Your Data',
    content: (
      <div className="mt-2 space-y-2">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          Depending on your jurisdiction and applicable laws (including the Digital Personal Data Protection Act, 2023), you have the following rights regarding your personal data:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs sm:text-sm">
          <li><strong>Right to Access:</strong> You have the right to request a summary of the personal data we hold about you.</li>
          <li><strong>Right to Correction:</strong> You may request the correction of inaccurate or misleading personal data.</li>
          <li><strong>Right to Erasure:</strong> You may request the deletion of your data, subject to legal or regulatory retention requirements (e.g., we cannot delete tax records before the statutory retention period expires).</li>
          <li><strong>Right to Withdraw Consent:</strong> Where processing is based on consent, you may withdraw it at any time (though this may affect our ability to provide certain services).</li>
        </ul>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">To exercise these rights, please contact us using the details provided in Section 10.</p>
      </div>
    ),
  },
  {
    num: '9',
    title: "Children's Privacy",
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        Our Website and professional services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child without parental consent, we will take steps to delete such information.
      </p>
    ),
  },
  {
    num: '10',
    title: 'Grievance Officer and Contact Information',
    content: (
      <div className="mt-2 space-y-3">
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          In accordance with the Information Technology Act, 2000, and the rules made thereunder, the name and contact details of the <strong>Grievance Officer</strong> are provided below. If you have any questions, concerns, or complaints regarding this Privacy Policy or if you wish to exercise your data rights, please contact:
        </p>
        <div className="p-5 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5 text-slate-700 text-xs sm:text-sm">
          <p className="font-bold text-primary-dark text-sm">Grievance Officer</p>
          <p className="font-semibold text-slate-800">Rahul B. Kavale &amp; Co.</p>
          <p><strong className="text-slate-900">Email:</strong> carahulbkavaleandco21@gmail.com</p>
          <p><strong className="text-slate-900">Phone:</strong> +91 70213 49102</p>
          <p><strong className="text-slate-900">Address:</strong> Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opposite Lane No. 6, Beside Laxman Hotel, Prabhat Road, Pune – 411004, Maharashtra, India.</p>
        </div>
        <p className="text-slate-500 text-xs italic">
          The Grievance Officer will acknowledge your complaint within 48 hours and endeavor to resolve it within 30 days of receipt.
        </p>
      </div>
    ),
  },
  {
    num: '11',
    title: 'Changes to This Privacy Policy',
    content: (
      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
        We reserve the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page with an updated &quot;Last Updated&quot; date. We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of the Website or our services after any changes constitutes your acceptance of the revised policy.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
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
                Privacy <span className="italic font-light text-[#2251ff]">Policy</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                Your trust is our foundation. Learn how <span className="font-semibold text-white">Rahul B. Kavale &amp; Co.</span> handles, stores, and protects your information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      {/* Content Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{ maxWidth: '56rem', marginLeft: 0, marginRight: 'auto' }}>
          {/* Intro */}
          <div className="mb-8 space-y-2">
            <p className="text-slate-500 text-xs"><strong>Last Updated:</strong> August 13, 2026</p>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              Welcome to <strong>Rahul B. Kavale &amp; Co.</strong> (&quot;the Firm,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). We are committed to protecting your privacy and ensuring the security of your personal and financial information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our professional services.
            </p>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              By using our Website or providing your information to us, you consent to the data practices described in this Privacy Policy.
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
        </div>
      </section>
    </div>
  );
}
