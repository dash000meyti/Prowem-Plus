import { MarketingFooter, MarketingHeader } from "@/components/marketing/chrome";
import {
  BetaSection,
  ConnectedSection,
  Hero,
  JourneySection,
  ManagedSection,
  OverviewSection,
  PromiseSection,
  WhatYouGet,
} from "@/components/marketing/sections";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-prowem-bg text-white">
      <MarketingHeader />
      <Hero />
      <PromiseSection />
      <WhatYouGet />
      <JourneySection />
      <ConnectedSection />
      <BetaSection />
      <ManagedSection />
      <OverviewSection />
      <MarketingFooter />
    </div>
  );
}
