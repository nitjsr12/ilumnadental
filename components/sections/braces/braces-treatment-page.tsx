"use client";

import "@/styles/invisalign-landing.css";

import { SectionShell } from "@/components/ui/section-shell";
import { BracesHeroBanner } from "@/components/sections/braces/braces-hero-banner";
import { BracesDescriptionSection } from "@/components/sections/braces/braces-description-section";
import { BracesTypesSection } from "@/components/sections/braces/braces-types-section";
import { BracesJourneySection } from "@/components/sections/braces/braces-journey-section";
import { BracesReviewsSection } from "@/components/sections/braces/braces-reviews-section";
import { BracesFinalCta } from "@/components/sections/braces/braces-final-cta";
import { BracesStickyWhatsapp } from "@/components/sections/braces/braces-sticky-whatsapp";

export function BracesTreatmentPage() {
  return (
    <div className="invisalign-page relative isolate">
      <BracesStickyWhatsapp />
      <SectionShell id="braces-hero-wrap" variant="surface" className="!pt-4 !pb-4" decor={false} animate={false}>
        <BracesHeroBanner />
      </SectionShell>

      <SectionShell variant="surface" className="!pt-0 !pb-6" decor={false} animate={false}>
        <BracesDescriptionSection />
      </SectionShell>

      <SectionShell id="braces-types-wrap" variant="surface" className="!pt-0 !pb-8" decor={false} animate={false}>
        <BracesTypesSection />
      </SectionShell>

      <SectionShell id="braces-process" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <BracesJourneySection />
      </SectionShell>

      <SectionShell id="braces-reviews-wrap" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <BracesReviewsSection />
      </SectionShell>

      <SectionShell variant="muted" className="!pt-0 !pb-14" decorDensity="soft" animate={false}>
        <BracesFinalCta />
      </SectionShell>
    </div>
  );
}
