import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Meet Our Expert CA Team & Leadership | Rahul B. Kavale & Co. Pune',
  description:
    'Meet CA Rahul B. Kavale and our dedicated team of financial experts, auditors, and tax advisors committed to your business\'s sustainable growth in Pune.',
  path: '/about-us/leadership',
});

export default function LeadershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
