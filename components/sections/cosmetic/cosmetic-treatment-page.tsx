"use client";

import "@/styles/invisalign-landing.css";

import { motion } from "motion/react";
import { cosmeticComparison } from "@/data/cosmetic-page";
import { SectionShell } from "@/components/ui/section-shell";
import { PremiumSectionHeader } from "@/components/ui/premium-section-header";
import { CosmeticHeroBanner } from "@/components/sections/cosmetic/cosmetic-hero-banner";
import { CosmeticDescriptionSection } from "@/components/sections/cosmetic/cosmetic-description-section";
import { CosmeticServicesSection } from "@/components/sections/cosmetic/cosmetic-services-section";
import { CosmeticJourneySection } from "@/components/sections/cosmetic/cosmetic-journey-section";
import { CosmeticCompareSplit } from "@/components/sections/cosmetic/cosmetic-compare-split";
import { CosmeticReviewsSection } from "@/components/sections/cosmetic/cosmetic-reviews-section";
import { CosmeticFinalCta } from "@/components/sections/cosmetic/cosmetic-final-cta";
import { CosmeticWhatsAppCta } from "@/components/sections/cosmetic/cosmetic-whatsapp-cta";
import { CosmeticStickyWhatsapp } from "@/components/sections/cosmetic/cosmetic-sticky-whatsapp";

export function CosmeticTreatmentPage() {
  return (
    <div className="invisalign-page relative isolate">
      <CosmeticStickyWhatsapp />

      <SectionShell id="cosmetic-hero" variant="surface" className="!pt-4 !pb-4" decor={false} animate={false}>
        <CosmeticHeroBanner />
      </SectionShell>

      <SectionShell variant="surface" className="!pt-0 !pb-6" decor={false} animate={false}>
        <CosmeticDescriptionSection />
      </SectionShell>

      <SectionShell id="cosmetic-services-wrap" variant="surface" className="!pt-0 !pb-8" decor={false} animate={false}>
        <CosmeticServicesSection />
      </SectionShell>

      <SectionShell id="cosmetic-process" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <CosmeticJourneySection />
      </SectionShell>

      <SectionShell id="cosmetic-compare" variant="surface" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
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
            title={cosmeticComparison.h2}
            titleClassName="invisalign-display-title !text-[clamp(1.35rem,2.6vw,2.15rem)] !text-[#0d1b3e] leading-tight"
            description={cosmeticComparison.subheading}
            className="relative z-[1] mx-auto max-w-4xl"
            descriptionClassName="!text-[#475569]"
          />

          <CosmeticCompareSplit />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="invisalign-compare-close relative z-[1] mx-auto mt-10 rounded-2xl px-6 py-8 text-center sm:px-8"
          >
            <h2 className="mx-auto max-w-xl text-lg font-extrabold leading-snug text-[#0d1b3e] sm:text-xl">
              {cosmeticComparison.closingHeading}
            </h2>
            <CosmeticWhatsAppCta className="hero-cta-primary btn-shimmer mt-6 !px-8 py-3.5 shadow-lg">
              {cosmeticComparison.cta}
            </CosmeticWhatsAppCta>
          </motion.div>
        </div>
      </SectionShell>

      <SectionShell id="cosmetic-reviews-wrap" variant="muted" decorDensity="soft" className="!pt-2 !pb-10" animate={false}>
        <CosmeticReviewsSection />
      </SectionShell>

      <SectionShell variant="muted" className="!pt-0 !pb-14" decorDensity="soft" animate={false}>
        <CosmeticFinalCta />
      </SectionShell>
    </div>
  );
}
