import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FeaturesHero } from "@/components/features-hero";
import { MonitoringFeatures } from "@/components/monitoring-features";
import { AutomationEngine } from "@/components/automation-engine";
import { PerformanceOptimization } from "@/components/performance-optimization";
import { TechnicalFAQ } from "@/components/technical-faq";
import { FeaturesCTA } from "@/components/features-cta";

export const metadata: Metadata = {
  title: "Features - krinAI Technical Specifications",
  description:
    "Deep dive into krinAI's monitoring, automation, and optimization capabilities.",
  keywords: [
    "website monitoring",
    "infrastructure automation",
    "performance optimization",
    "DevOps",
    "SRE",
    "observability",
  ],
  openGraph: {
    title: "Features - krinAI Technical Specifications",
    description:
      "Deep dive into krinAI's monitoring, automation, and optimization capabilities.",
    type: "website",
  },
};

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="relative">
        <FeaturesHero />
        <MonitoringFeatures />
        <AutomationEngine />
        <PerformanceOptimization />
        <TechnicalFAQ />
        <FeaturesCTA />
      </main>
      <Footer />
    </>
  );
}
