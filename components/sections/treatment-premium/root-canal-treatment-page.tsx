"use client";

import "@/styles/treatment-premium.css";

import { rootCanalPremiumContent } from "@/data/root-canal-treatment-page";
import { SectionShell } from "@/components/ui/section-shell";
import { TreatmentPremiumHero } from "@/components/sections/treatment-premium/treatment-premium-hero";
import { TreatmentPremiumIntro } from "@/components/sections/treatment-premium/treatment-premium-intro";
import { TreatmentPremiumUspSection } from "@/components/sections/treatment-premium/treatment-premium-usp-section";
import { TreatmentPremiumGallery } from "@/components/sections/treatment-premium/treatment-premium-gallery";
import { TreatmentPremiumReviews } from "@/components/sections/treatment-premium/treatment-premium-reviews";
import { TreatmentPremiumFinalCta } from "@/components/sections/treatment-premium/treatment-premium-final-cta";

export function RootCanalTreatmentPage() {
  const c = rootCanalPremiumContent;

  return (
    <div className="treatment-premium-page">
      <SectionShell id="root-canal-hero" variant="surface" className="!pt-6 !pb-8" decor={false} animate={false}>
        <TreatmentPremiumHero {...c.hero} media={c.hero.media} sectionTag="01" />
      </SectionShell>

      <SectionShell variant="surface" className="!pt-0 !pb-8" decor={false} animate={false}>
        <TreatmentPremiumIntro {...c.intro} sectionTag="02" />
      </SectionShell>

      <SectionShell variant="muted" decorDensity="soft" className="!pb-10" animate={false}>
        <TreatmentPremiumUspSection usps={c.usps} sectionTag="03" />
      </SectionShell>

      <SectionShell variant="surface" className="!pb-10" decor={false} animate={false}>
        <TreatmentPremiumGallery {...c.clinicalGallery} sectionTag="04" />
      </SectionShell>

      <SectionShell variant="muted" className="!pb-10" decorDensity="soft" animate={false}>
        <TreatmentPremiumReviews {...c.reviews} sectionTag="05" />
      </SectionShell>

      <SectionShell variant="surface" className="!pb-14" decor={false} animate={false}>
        <TreatmentPremiumFinalCta heading={c.finalCta.heading} cta={c.finalCta.cta} sectionTag="06" />
      </SectionShell>
    </div>
  );
}