import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy & Data Protection | Rahul B. Kavale & Co. Pune',
  description:
    'Read the privacy policy of Rahul B. Kavale & Co. We are committed to protecting your financial data and maintaining strict confidentiality in Pune and across India.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
