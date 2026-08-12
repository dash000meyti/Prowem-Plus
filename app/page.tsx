import {
  Hero,
  JourneySection,
  OverviewSection,
  PromiseSection,
  ResponsiveSection,
  WhatYouGet,
} from "@/components/marketing/sections";
import { MarketingFooter, MarketingHeader } from "@/components/marketing/chrome";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-prowem-bg">
      <MarketingHeader />
      <Hero />
      <PromiseSection />
      <WhatYouGet />
      <JourneySection />
      <ResponsiveSection />
      <OverviewSection />
      <MarketingFooter />
    </div>
  );
}
