"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { TreatmentPremiumSectionFrame } from "@/components/sections/treatment-premium/treatment-premium-section-frame";
import { TreatmentPremiumBenefitsStrip } from "@/components/sections/treatment-premium/treatment-premium-benefits-strip";
import { TreatmentPremiumParallaxTitle } from "@/components/sections/treatment-premium/treatment-premium-parallax-title";

type Props = {
  title: string;
  description: string;
  benefits?: readonly string[];
  sectionTag?: string;
};

export function TreatmentPremiumIntro({ title, description, benefits, sectionTag = "02" }: Props) {
  return (
    <TreatmentPremiumSectionFrame sectionTag={sectionTag} tone="white" innerClassName="!py-8 sm:!py-10">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-start gap-3"
      >
        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#04437f]/10">
          <Sparkles className="h-4 w-4 text-[#1781be]" aria-hidden />
        </span>
        <div>
          <TreatmentPremiumParallaxTitle className="text-lg font-extrabold text-[#0d1b3e] sm:text-xl">
            {title}
          </TreatmentPremiumParallaxTitle>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">{description}</p>
        </div>
      </motion.div>
      {benefits ? <TreatmentPremiumBenefitsStrip items={benefits} /> : null}
    </TreatmentPremiumSectionFrame>
  );
}