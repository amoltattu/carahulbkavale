export interface ServiceDetails {
  slug: string;
  title: string;
  category: 'income-tax' | 'gst-services' | 'corporate-law' | 'audit-assurance';
  categoryLabel: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  introduction: string;
  benefits: string[];
  complianceRelevance: string;
  businessScenarios: string[];
  whatWeDo: { title: string; desc: string }[];
  deliverables: string[];
  engagementSteps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  relatedServices?: { title: string; slug: string; category: string }[];
}

import { incomeTaxData } from './services/incomeTaxData';
import { gstAdvisoryData } from './services/gstAdvisoryData';
import { corporateLawData } from './services/corporateLawData';

export const servicesData: Record<string, ServiceDetails> = {
  ...incomeTaxData,
  ...gstAdvisoryData,
  ...corporateLawData,
  // ...auditAssuranceData,
};

servicesData['assessing-officer-representation'] = servicesData['assessing-officer'];
