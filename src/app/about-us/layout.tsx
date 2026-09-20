import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Trusted Chartered Accountant Firm in Pune | Rahul B. Kavale & Co.',
  description:
    'Learn about Rahul B. Kavale & Co., a leading CA firm in Pune offering 8+ years of expertise in tax, audit, GST, and corporate compliance for growing businesses.',
  path: '/about-us',
});

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
