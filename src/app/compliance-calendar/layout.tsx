import { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Tax Compliance Calendar & Due Date Diary 2026 | Rahul B. Kavale & Co.',
  description:
    'Comprehensive 2026 tax calendar & compliance schedule for Indian businesses. Monthly due dates, statutory forms, and late penalty guidelines for Income Tax, TDS, GST, ROC, and PF/ESIC.',
  path: '/compliance-calendar',
  keywords: [
    'tax compliance calendar 2026',
    'due date diary india',
    'gst due dates 2026',
    'income tax deadline calendar',
    'tds return filing dates',
    'roc filing due date calendar',
    'compliance calendar pune ca firm',
    'statutory deadlines india'
  ],
});

export default function ComplianceCalendarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
