import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Rahul B. Kavale & Co. | Audit, Tax & Advisory',
  description:
    'Contact Rahul B. Kavale & Co. for audit, tax, GST, company law, and business advisory support in Pune and across India.',
  path: '/contact',
  keywords: ['contact chartered accountant Pune', 'audit firm contact', 'tax advisor contact India'],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
