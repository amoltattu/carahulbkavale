import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Our Mission & Values | Top CA Firm in Pune | Rahul B. Kavale & Co.',
  description:
    'Discover the core values, mission, and founder-led advisory approach that makes Rahul B. Kavale & Co. a trusted financial partner in Maharashtra.',
  path: '/about-us/who-we-are',
});

export default function WhoWeAreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
