import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service | Rahul B. Kavale & Co.',
  description:
    'Read the terms governing the use of Rahul B. Kavale & Co. website content, resources, and professional information.',
  path: '/terms-of-service',
});

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
