import React from 'react';
import { SITE_URL, SITE_NAME } from '@/lib/seo';

interface FAQSchemaItem {
  q: string;
  a: string;
}

interface BreadcrumbSchemaItem {
  name: string;
  item: string;
}

interface SchemaMarkupProps {
  type: 'LocalBusiness' | 'FAQPage' | 'BreadcrumbList' | 'Service' | 'BlogPosting' | 'Article';
  data: any;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  let schemaData: any = null;

  if (type === 'LocalBusiness') {
    schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['AccountingService', 'ProfessionalService', 'LocalBusiness'],
          '@id': `${SITE_URL}/#firm`,
          'name': SITE_NAME,
          'alternateName': 'Rahul B. Kavale & Co.',
          'image': `${SITE_URL}/ca-logo.png`,
          'logo': `${SITE_URL}/ca-logo.png`,
          'telephone': '+91 70213 49102',
          'email': 'carahulbkavaleandco21@gmail.com',
          'url': SITE_URL,
          'description': 'Chartered Accountants firm in Pune, Maharashtra offering Income Tax Advisory, GST Compliance, Corporate Law & Secretarial Services, Audits, and Financial Planning.',
          'foundingDate': '2021',
          'priceRange': '₹₹₹',
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opp. Lane No. 6, Beside Laxman Hotel, Prabhat Road',
            'addressLocality': 'Pune',
            'addressRegion': 'Maharashtra',
            'postalCode': '411004',
            'addressCountry': 'IN'
          },
          'geo': {
            '@type': 'GeoCoordinates',
            'latitude': 18.513815,
            'longitude': 73.8366934
          },
          'hasMap': 'https://www.google.com/maps/place/Rahul+B+Kavale+%26+Co/@18.513815,73.8366934,17z/data=!4m6!3m5!1s0x3bc2bf313837253d:0x9aa4490dc1ef018e!8m2!3d18.513816!4d73.8366811!16s%2Fg%2F11sbpx0311',
          'openingHoursSpecification': [
            {
              '@type': 'OpeningHoursSpecification',
              'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              'opens': '09:00',
              'closes': '18:30'
            }
          ],
          'areaServed': [
            { '@type': 'City', 'name': 'Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Prabhat Road, Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Hinjewadi (IT Park), Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Pimpri Chinchwad (PCMC), Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Karvenagar, Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Kothrud, Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Pune Satara Road, Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Kondhwa Budruk, Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Gokhale Nagar, Pune' },
            { '@type': 'AdministrativeArea', 'name': 'Deccan Gymkhana, Pune' },
            { '@type': 'State', 'name': 'Maharashtra' },
            { '@type': 'Country', 'name': 'India' }
          ],
          'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': '4.9',
            'reviewCount': '7',
            'bestRating': '5',
            'worstRating': '1'
          },
          'knowsAbout': [
            'Income Tax Return (ITR) Filing',
            'GST Audits & Appeals (Section 65 & GSTAT)',
            'Statutory & Tax Audits',
            'Corporate Law & Secretarial Compliance',
            'Financial Advisory & Bank Reconciliations',
            'Startup Advisory & Business Valuation'
          ],
          'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': 'Chartered Accountancy & Financial Advisory Services',
            'itemListElement': [
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Income Tax Advisory & Scrutiny Representation' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'GST Filing, Audit & GSTAT Appeals' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Corporate Law, Secretarial & MCA Compliance' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Statutory, Internal & Bank Audits' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'NRI Taxation Advisory' } },
              { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Trademark & IP Registration Facilitation' } }
            ]
          },
          'sameAs': [
            SITE_URL,
            'https://www.justdial.com/Pune/Rahul-B-Kavale-Co-Prabhat-Road/020PXX20-XX20-240405141304-U4K4_BZDET',
            'https://www.youtube.com/@rahulkavale117',
            'https://www.ambitionbox.com/overview/rahul-b-kavale-and-co-overview',
            'https://www.ambitionbox.com/reviews/rahul-b-kavale-and-co-reviews',
            'https://www.google.com/maps/place/Rahul+B+Kavale+%26+Co/@18.513815,73.8366934,17z/data=!4m6!3m5!1s0x3bc2bf313837253d:0x9aa4490dc1ef018e!8m2!3d18.513816!4d73.8366811!16s%2Fg%2F11sbpx0311'
          ]
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          'url': SITE_URL,
          'name': SITE_NAME,
          'description': 'Chartered Accountants & Business Advisors in Pune, Maharashtra',
          'inLanguage': 'en-IN'
        }
      ]
    };
  } else if (type === 'Service') {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': data.title,
      'description': data.tagline || (Array.isArray(data.overview) ? data.overview[0] : data.description),
      'serviceType': data.categoryLabel || 'Chartered Accountancy Service',
      'url': `${SITE_URL}/services/${data.category}/${data.slug}`,
      'provider': {
        '@type': 'AccountingService',
        'name': SITE_NAME,
        'url': SITE_URL,
        'telephone': '+91 70213 49102',
        'email': 'carahulbkavaleandco21@gmail.com',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opp. Lane No. 6, Beside Laxman Hotel, Prabhat Road',
          'addressLocality': 'Pune',
          'addressRegion': 'Maharashtra',
          'postalCode': '411004',
          'addressCountry': 'IN'
        }
      },
      'areaServed': [
        { '@type': 'City', 'name': 'Pune' },
        { '@type': 'State', 'name': 'Maharashtra' },
        { '@type': 'Country', 'name': 'India' }
      ]
    };
  } else if (type === 'BlogPosting' || type === 'Article') {
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': data.title,
      'description': data.summary || data.introduction,
      'datePublished': data.datePublished || '2025-01-01',
      'dateModified': data.dateModified || data.datePublished || '2025-01-01',
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/blog/${data.slug}`
      },
      'author': {
        '@type': 'Person',
        'name': data.author || 'CA Rahul B. Kavale',
        'jobTitle': 'Managing Partner',
        'worksFor': {
          '@type': 'AccountingService',
          'name': SITE_NAME
        }
      },
      'publisher': {
        '@type': 'Organization',
        'name': SITE_NAME,
        'url': SITE_URL,
        'logo': {
          '@type': 'ImageObject',
          'url': `${SITE_URL}/ca-logo.png`
        }
      },
      'image': data.image ? [data.image] : [`${SITE_URL}/images/service-income-tax.png`],
      'inLanguage': 'en-IN'
    };
  } else if (type === 'FAQPage') {
    const faqs: FAQSchemaItem[] = data;
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': (faqs || []).map(faq => ({
        '@type': 'Question',
        'name': faq.q || (faq as any).question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.a || (faq as any).answer
        }
      }))
    };
  } else if (type === 'BreadcrumbList') {
    const items: BreadcrumbSchemaItem[] = data;
    schemaData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': (items || []).map((item, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': item.name,
        'item': item.item
      }))
    };
  }

  if (!schemaData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
