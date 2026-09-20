import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blog Insights & Tax Updates | Rahul B. Kavale & Co.',
  description:
    'Read founder-led insights on audit, taxation, compliance, GST, company law, and industry-specific financial reporting developments.',
  path: '/blog',
  keywords: ['tax blog India', 'audit insights', 'GST articles', 'company law updates'],
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
