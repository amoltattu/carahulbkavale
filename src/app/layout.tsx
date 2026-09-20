import type { Metadata } from "next";
import { Manrope, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import DevelopmentPhaseButton from "@/components/DevelopmentPhaseButton";
import PagePreloader from "@/components/PagePreloader";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_NAME, SITE_URL, absoluteUrl, FOUNDATIONAL_KEYWORDS } from "@/lib/seo";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Rahul B. Kavale & Co. | Chartered Accountants & Business Advisors",
    template: "%s",
  },
  description:
    "Rahul B. Kavale & Co. – Chartered accountancy practice in Pune offering direct tax planning, GST advisory, statutory audits, and corporate compliance. Consultation available.",
  keywords: FOUNDATIONAL_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rahul B. Kavale & Co. | Trusted Financial Advisors",
    description: "Navigate corporate taxation, audits, compliance, and growth with confidence.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: absoluteUrl("/ca-logo.png"),
        width: 500,
        height: 500,
        alt: "CA India - Rahul B. Kavale & Co.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul B. Kavale & Co. | Trusted Financial Advisors",
    description: "Navigate corporate taxation, audits, compliance, and growth with confidence.",
    images: [absoluteUrl("/ca-logo.png")],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/ca-logo.png', type: 'image/png' },
      { url: '/ca-logo.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: '/ca-logo.png',
  },
  verification: {
    google: "LTrS-j4dKOGH-vGa4E9sOL_SkHMOfRhJYMhWwDLSl5A",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable} scroll-smooth h-full antialiased`}
    >
      <head>
        <meta name="google-site-verification" content="LTrS-j4dKOGH-vGa4E9sOL_SkHMOfRhJYMhWwDLSl5A" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/ca-logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/ca-logo.png" />
      </head>
      <body className="font-sans min-h-full flex flex-col bg-[#FAF6EE] text-[#0B1E36] selection:bg-accent/30 selection:text-primary">
        {/* Skip navigation — must be first focusable element on every page (WCAG 2.4.1) */}
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        <SchemaMarkup type="LocalBusiness" data={null} />
        <Header />
        <main id="main-content" className="flex-grow" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <DevelopmentPhaseButton />
        <PagePreloader />
      </body>
    </html>
  );
}
