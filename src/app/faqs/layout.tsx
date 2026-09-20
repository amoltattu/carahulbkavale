import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions | Rahul B. Kavale & Co.',
  description:
    'Find answers to common questions about direct taxes, GST registrations, company incorporation timelines, and financial audits.',
  path: '/faqs',
});

export default function FAQsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
