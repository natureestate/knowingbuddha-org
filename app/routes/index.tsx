import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "~/components/home/hero-section";
import { MissionSection } from "~/components/home/mission-section";
import { CorePillarsSection } from "~/components/home/core-pillars-section";
import { NewsSection } from "~/components/home/news-section";
import { CtaSection } from "~/components/home/cta-section";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <CorePillarsSection />
      <NewsSection />
      <CtaSection />
    </>
  );
}
