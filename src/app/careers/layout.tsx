import { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Careers, Articleship & Internships in Pune | Rahul B. Kavale & Co.',
  description:
    'Join Rahul B. Kavale & Co. . Career & internship opportunities for Chartered Accountants and Tax Associates across Prabhat Road & Karvenagar, Pune.',
  path: '/careers',
  keywords: [
    'CA articleship Pune',
    'tax internship Karvenagar Pune',
    'Accountant in CA Rahul B Kavale and co',
    'SPPU finance internship CA firm Pune',
    'Rahul B Kavale AmbitionBox review',
    'Life at Rahul B Kavale and Co',
    'careers at ca firm pune',
    'chartered accountant job pune'
  ],
});

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
