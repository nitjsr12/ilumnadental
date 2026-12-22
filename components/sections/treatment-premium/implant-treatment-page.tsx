"use client";

import "@/styles/invisalign-landing.css";

import { motion } from "motion/react";
import { implantsComparison } from "@/data/implant-treatment-page";
import { SectionShell } from "@/components/ui/section-shell";
import { PremiumSectionHeader } from "@/components/ui/premium-section-header";
import { ImplantsHeroBanner } from "@/components/sections/implants/implants-hero-banner";
import { ImplantsDescriptionSection } from "@/components/sections/implants/implants-description-section";
import { ImplantsTypesSection } from "@/components/sections/implants/implants-types-section";
import { ImplantsJourneySection } from "@/components/sections/implants/implants-journey-section";
import { ImplantsCompareSplit } from "@/components/sections/implants/implants-compare-split";
import { ImplantsReviewsSection } from "@/components/sections/implants/implants-reviews-section";
import { ImplantsFinalCta } from "@/components/sections/implants/implants-final-cta";
import { ImplantsWhatsAppCta } from "@/components/sections/implants/implants-whatsapp-cta";
import { ImplantsStickyWhatsapp } from "@/components/sections/implants/implants-sticky-whatsapp";

export function ImplantTreatmentPage() {
  return (
    <div className="invisalign-page relative isolate">
      <ImplantsStickyWhatsapp />

      <SectionShell id="implants-hero" variant="surface" className="!pt-4 !pb-4" decor={false} animate={false}>
        <ImplantsHeroBanner />
      </SectionShell>

      <SectionShell variant="surface" className="!pt-0 !pb-6" decor={false} animate={false}>
        <ImplantsDescriptionSection />
      </SectionShell>

      <SectionShell id="implants-types-wrap" variant="surface" className="!pt-0 !pb-8" decor={false} animate={false}>
        <ImplantsTypesSection />
      </SectionShell>

      <SectionShell id="implants-process" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <ImplantsJourneySection />
      </SectionShell>

      <SectionShell id="implants-compare" variant="surface" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <div className="invisalign-compare-arena relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-[#fffbf7] px-4 py-10 sm:px-6 sm:py-12 lg:rounded-[2.25rem] lg:px-8 lg:py-12">
          <span
            className="invisalign-section-tag pointer-events-none absolute right-6 top-6 hidden text-[4.5rem] font-black leading-none text-[#04437f]/[0.06] sm:block lg:right-10 lg:top-8"
            aria-hidden
          >
            05
          </span>
          <div aria-hidden className="invisalign-compare-mesh pointer-events-none absolute inset-0" />
          <div aria-hidden className="invisalign-compare-dots pointer-events-none absolute inset-0" />

          <PremiumSectionHeader
            align="center"
            title={implantsComparison.h2}
            titleClassName="invisalign-display-title !text-[clamp(1.35rem,2.6vw,2.15rem)] !text-[#0d1b3e] leading-tight"
            description={implantsComparison.subheading}
            className="relative z-[1] mx-auto max-w-4xl"
            descriptionClassName="!text-[#475569]"
          />

          <ImplantsCompareSplit />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="invisalign-compare-close relative z-[1] mx-auto mt-10 rounded-2xl px-6 py-8 text-center sm:px-8"
          >
            <h2 className="mx-auto max-w-xl text-lg font-extrabold leading-snug text-[#0d1b3e] sm:text-xl">
              {implantsComparison.closingHeading}
            </h2>
            <ImplantsWhatsAppCta className="hero-cta-primary btn-shimmer mt-6 !px-8 py-3.5 shadow-lg">
              {implantsComparison.cta}
            </ImplantsWhatsAppCta>
          </motion.div>
        </div>
      </SectionShell>

      <SectionShell id="implants-reviews-wrap" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <ImplantsReviewsSection />
      </SectionShell>

      <SectionShell variant="muted" className="!pt-0 !pb-14" decorDensity="soft" animate={false}>
        <ImplantsFinalCta />
      </SectionShell>
    </div>
  );
}
