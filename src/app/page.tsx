import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutFirm from "@/components/sections/AboutFirm";
import ScrollBanner from "@/components/sections/ScrollBanner";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TeamSection from "@/components/sections/TeamSection";
import OurServices from "@/components/sections/OurServices";
import MidPageCtaBand from "@/components/sections/MidPageCtaBand";
import BlogsSection from "@/components/sections/BlogsSection";
import Testimonials from "@/components/sections/Testimonials";
import ContactSection from "@/components/sections/ContactSection";
import CareersSection from "@/components/sections/CareersSection";
import SchemaMarkup from "@/components/SchemaMarkup";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "CA in Pune | Rahul B. Kavale & Co. – Tax, Audit & Corporate Advisory",
  description:
    "Rahul B. Kavale & Co. is an ICAI-registered chartered accountancy practice in Pune offering direct tax representation, GST advisory, statutory audits & corporate compliance. Schedule a consultation.",
  path: "/",
  keywords: [
    "CA in Pune",
    "chartered accountant in Pune",
    "CA firm Pune",
    "CA firm Prabhat Road Pune",
    "CA Karvenagar Pune",
    "GST consultant Pune",
    "tax advisor Pune",
    "audit firm Pune",
    "income tax filing Pune",
    "business advisory Pune",
    "initial consultation chartered accountant",
  ],
});

export default function Home() {
  return (
    <>
      <SchemaMarkup type="LocalBusiness" data={{}} />
      <HeroSection />
      <AboutFirm />

      {/* ── Cohesive "Authority & Trust" Block Early on Page ── */}
      <WhyChooseUs />
      <TeamSection />

      <ScrollBanner />
      <OurServices />

      {/* ── Testimonials Moved UP (Right after OurServices) ── */}
      <Testimonials />

      <MidPageCtaBand />
      <BlogsSection />
      <ContactSection />
      <CareersSection />
    </>
  );
}
