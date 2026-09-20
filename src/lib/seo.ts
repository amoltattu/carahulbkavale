import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rahulbkavaleandco.com";
export const SITE_NAME = "Rahul B. Kavale & Co.";
export const DEFAULT_OG_IMAGE = "/ca-logo.png";

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export const FOUNDATIONAL_KEYWORDS = [
  "CA in Pune",
  "Chartered Accountant in Pune",
  "Chartered Accountant Pune",
  "Auditing",
  "Tax Consultancy",
  "Chartered Accountants",
  "Taxation Advisory",
  "Statutory Audit",
  "GST Consultancy",
  "Corporate Tax Planning",
  "Income Tax Return Filing",
  "CA Firm in Pune",
  "CA Firm Prabhat Road Pune",
  "Financial Advisory",
  "Business Advisory Services",
  "Company Registration",
  "Secretarial Services",
  "Internal Audit",
  "Direct & Indirect Tax",
  "NRI Tax Advisory",
  "DPIIT Startup India Registration",
  "chartered accountant services",
  "tax advisory services india",
  "corporate compliance services",
  "audit services for companies",
  "indirect tax consultant",
  "chartered accountant near me",
  "ca firm in india",
  "best chartered accountant mumbai",
  "gst consultant india",
  "chartered accountant for small business",
  "tax planning services for companies",
  "corporate tax advisory india",
  "financial audit services india",
  "direct tax vs indirect tax",
  "gst compliance checklist",
  "corporate tax rates india 2026",
  "how to choose chartered accountant",
  "roc compliance requirements",
  "digital accounting automation",
  "regulatory filing services",
  "enterprise tax planning",
  "business advisory services ca",
  "tax compliance issues",
  "audit preparation checklist",
  "gst return filing help",
  "corporate restructuring advisor",
  "manufacturing company auditor",
  "startup accounting services",
  "export import tax consultant",
  "real estate tax advisor",
  "8 year experience chartered accountant",
  "trusted ca firm india",
  "partner led accounting firm",
  "best CA in Pune",
  "best chartered accountant Pune",
  "top CA firm Pune",
  "CA firm Prabhat Road Pune",
  "chartered accountant near me Pune",
  "free consultation chartered accountant Pune",
  "GST consultant Pune",
  "income tax filing Pune",
  "statutory audit Pune",
  "local vs global tax planning India",
  "trust audit services India",
  "hospitality GST advisory India",
  "chartered accuntant Pune",
  "charted accountant Pune",
  "CA Rahul B Kavale and Co reviews",
  "Rahul B Kavale and Co AmbitionBox",
  "Life at Rahul B Kavale and Co",
  "CA firm Karvenagar Pune",
  "Chartered Accountant Karvenagar",
  "tax consultant Karvenagar Pune",
  "income tax filing Karvenagar",
  "Accountant in CA Rahul B Kavale and co",
  "Savitribai Phule Pune University commerce internship CA firm",
  "SPPU financial analyst internship Pune",
  "CA articleship Pune Karvenagar Prabhat Road",
  "Rahul B Kavale Justdial",
  "Rahul B Kavale YouTube",
  "CA firm Hinjewadi Pune",
  "Chartered Accountant Hinjewadi",
  "CA in Pimpri Chinchwad",
  "Chartered Accountant PCMC",
  "CA Pune Satara Road",
  "Certified Public Accountants Prabhat Road Pune",
  "BMCC commerce internship CA firm Pune",
  "IMERT MBA finance internship Pune",
  "IndSearch finance internship Pune",
  "Business Analyst Rahul B Kavale and Co",
  "I-Tax software filing CA firm Pune",
  "SAP FICO bank reconciliation internship Pune"
];

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  const mergedKeywords = keywords 
    ? Array.from(new Set([...keywords, ...FOUNDATIONAL_KEYWORDS]))
    : FOUNDATIONAL_KEYWORDS;

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_IN",
      type,
      images: [
        {
          url: imageUrl,
          width: 500,
          height: 500,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
        },
      }
      : {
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
}

export function toIsoDate(dateValue: string) {
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}
