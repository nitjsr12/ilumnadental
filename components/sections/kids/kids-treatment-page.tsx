"use client";

import "@/styles/invisalign-landing.css";

import { SectionShell } from "@/components/ui/section-shell";
import { KidsHeroBanner } from "@/components/sections/kids/kids-hero-banner";
import { KidsDescriptionSection } from "@/components/sections/kids/kids-description-section";
import { KidsServicesSection } from "@/components/sections/kids/kids-services-section";
import { KidsJourneySection } from "@/components/sections/kids/kids-journey-section";
import { KidsVisitSection } from "@/components/sections/kids/kids-visit-section";
import { KidsReviewsSection } from "@/components/sections/kids/kids-reviews-section";
import { KidsFinalCta } from "@/components/sections/kids/kids-final-cta";
import { KidsStickyWhatsapp } from "@/components/sections/kids/kids-sticky-whatsapp";

export function KidsTreatmentPage() {
  return (
    <div className="invisalign-page relative isolate">
      <KidsStickyWhatsapp />
      <SectionShell id="kids-hero-wrap" variant="surface" className="!pt-4 !pb-4" decor={false} animate={false}>
        <KidsHeroBanner />
      </SectionShell>

      <SectionShell variant="surface" className="!pt-0 !pb-6" decor={false} animate={false}>
        <KidsDescriptionSection />
      </SectionShell>

      <SectionShell id="kids-services-wrap" variant="muted" decorDensity="soft" className="!pt-2 !pb-8" animate={false}>
        <KidsServicesSection />
      </SectionShell>

      <SectionShell id="kids-process" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <KidsJourneySection />
      </SectionShell>

      <SectionShell id="kids-visit-wrap" variant="surface" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <KidsVisitSection />
      </SectionShell>

      <SectionShell id="kids-reviews-wrap" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <KidsReviewsSection />
      </SectionShell>

      <SectionShell variant="muted" className="!pt-0 !pb-14" decorDensity="soft" animate={false}>
        <KidsFinalCta />
      </SectionShell>
    </div>
  );
}
