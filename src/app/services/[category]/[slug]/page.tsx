import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { servicesData } from '@/data/servicesData';
import ServicePageLayout from '@/components/ServicePageLayout';
import { buildMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

// Generate static params for the 15 dynamic service pages
export async function generateStaticParams() {
  return Object.entries(servicesData).map(([key, service]) => ({
    category: service.category,
    slug: key,
  }));
}

// Dynamic SEO Metadata Generator
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];

  if (!service || service.category !== resolvedParams.category) {
    return buildMetadata({
      title: 'Service Not Found | Rahul B. Kavale & Co.',
      description: 'The requested service page could not be found.',
      path: '/services',
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.category}/${service.slug}`,
    keywords: service.keywords.split(',').map((keyword) => keyword.trim()),
  });
}

export default async function ServiceDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];

  // Validate path consistency
  if (!service || service.category !== resolvedParams.category) {
    notFound();
  }

  // Get unique services by slug to avoid duplicates from aliases
  const uniqueServices = Array.from(
    new Map(Object.values(servicesData).map((s) => [s.slug, s])).values()
  );

  const categoryServices = uniqueServices.filter((s) => s.category === service.category);
  const currentIndex = categoryServices.findIndex((s) => s.slug === service.slug);
  
  let dynamicRelated: typeof categoryServices = [];
  if (currentIndex !== -1) {
    const numServices = categoryServices.length;
    if (numServices <= 5) {
      dynamicRelated = categoryServices.filter((_, i) => i !== currentIndex);
    } else {
      let start = Math.max(0, currentIndex - 2);
      let end = Math.min(numServices - 1, currentIndex + 2);
      
      // Adjust window to ensure we get 4 related services if at the edges
      if (currentIndex - start < 2) {
        end = Math.min(numServices - 1, end + (2 - (currentIndex - start)));
      } else if (end - currentIndex < 2) {
        start = Math.max(0, start - (2 - (end - currentIndex)));
      }
      
      dynamicRelated = categoryServices.slice(start, end + 1).filter((_, i) => (start + i) !== currentIndex);
    }
  }

  const relatedServices = service.relatedServices ?? dynamicRelated.map((s) => ({
    title: s.title,
    slug: s.slug,
    category: s.category,
  }));

  return (
    <main>
      <ServicePageLayout service={service} relatedServices={relatedServices} />
    </main>
  );
}
