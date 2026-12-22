"use client";

import "@/styles/invisalign-landing.css";

import { motion } from "motion/react";
import { rootCanalComparison } from "@/data/root-canal-treatment-page";
import { SectionShell } from "@/components/ui/section-shell";
import { PremiumSectionHeader } from "@/components/ui/premium-section-header";
import { RootCanalHeroBanner } from "@/components/sections/root-canal/root-canal-hero-banner";
import { RootCanalDescriptionSection } from "@/components/sections/root-canal/root-canal-description-section";
import { RootCanalOptionsSection } from "@/components/sections/root-canal/root-canal-options-section";
import { RootCanalJourneySection } from "@/components/sections/root-canal/root-canal-journey-section";
import { RootCanalCompareSplit } from "@/components/sections/root-canal/root-canal-compare-split";
import { RootCanalReviewsSection } from "@/components/sections/root-canal/root-canal-reviews-section";
import { RootCanalFinalCta } from "@/components/sections/root-canal/root-canal-final-cta";
import { RootCanalWhatsAppCta } from "@/components/sections/root-canal/root-canal-whatsapp-cta";
import { RootCanalStickyWhatsapp } from "@/components/sections/root-canal/root-canal-sticky-whatsapp";

export function RootCanalTreatmentPage() {
  return (
    <div className="invisalign-page relative isolate">
      <RootCanalStickyWhatsapp />

      <SectionShell id="root-canal-hero" variant="surface" className="!pt-4 !pb-4" decor={false} animate={false}>
        <RootCanalHeroBanner />
      </SectionShell>

      <SectionShell variant="surface" className="!pt-0 !pb-6" decor={false} animate={false}>
        <RootCanalDescriptionSection />
      </SectionShell>

      <SectionShell id="root-canal-options-wrap" variant="surface" className="!pt-0 !pb-8" decor={false} animate={false}>
        <RootCanalOptionsSection />
      </SectionShell>

      <SectionShell id="root-canal-process" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <RootCanalJourneySection />
      </SectionShell>

      <SectionShell id="root-canal-compare" variant="surface" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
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
            title={rootCanalComparison.h2}
            titleClassName="invisalign-display-title !text-[clamp(1.35rem,2.6vw,2.15rem)] !text-[#0d1b3e] leading-tight"
            description={rootCanalComparison.subheading}
            className="relative z-[1] mx-auto max-w-4xl"
            descriptionClassName="!text-[#475569]"
          />

          <RootCanalCompareSplit />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="invisalign-compare-close relative z-[1] mx-auto mt-10 rounded-2xl px-6 py-8 text-center sm:px-8"
          >
            <h2 className="mx-auto max-w-xl text-lg font-extrabold leading-snug text-[#0d1b3e] sm:text-xl">
              {rootCanalComparison.closingHeading}
            </h2>
            <RootCanalWhatsAppCta className="hero-cta-primary btn-shimmer mt-6 !px-8 py-3.5 shadow-lg">
              {rootCanalComparison.cta}
            </RootCanalWhatsAppCta>
          </motion.div>
        </div>
      </SectionShell>

      <SectionShell id="root-canal-reviews-wrap" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <RootCanalReviewsSection />
      </SectionShell>

      <SectionShell variant="muted" className="!pt-0 !pb-14" decorDensity="soft" animate={false}>
        <RootCanalFinalCta />
      </SectionShell>
    </div>
  );
}
