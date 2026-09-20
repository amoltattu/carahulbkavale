import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      {
        source: '/about',
        destination: '/about-us',
        permanent: true,
      },
      {
        source: '/about-us/who-we-are',
        destination: '/about-us',
        permanent: true,
      },
      {
        source: '/blogs',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blogs/:path*',
        destination: '/blog/:path*',
        permanent: true,
      },
      {
        source: '/services/income-tax-practice',
        destination: '/services/income-tax',
        permanent: true,
      },
      {
        source: '/services/gst-compliance',
        destination: '/services/gst-services',
        permanent: true,
      },
      {
        source: '/services/audit-assurance',
        destination: '/services/income-tax/tax-audit',
        permanent: true,
      },
      {
        source: '/services/corporate-advisory',
        destination: '/services/corporate-law',
        permanent: true,
      },
      {
        source: '/services/corporate-law/audit-assurance',
        destination: '/services/income-tax/tax-audit',
        permanent: true,
      },
      {
        source: '/services/corporate-law/advisory',
        destination: '/services/corporate-law',
        permanent: true,
      },
      {
        source: '/chartered-accuntant',
        destination: '/',
        permanent: true,
      },
      {
        source: '/charted-accountant',
        destination: '/',
        permanent: true,
      },
      {
        source: '/chartered-accountant-pune',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ca-firm-pune',
        destination: '/',
        permanent: true,
      },
      {
        source: '/industries',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/industries/agriculture',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/industries/bfsi',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/industries/logistics',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/industries/it-ites',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/industries/:path*',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/resources',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/blog/best-chartered-accountant-in-pune-complete-guide',
        destination: '/blog/how-to-choose-a-chartered-accountant-in-pune',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
