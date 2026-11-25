"use client";

import { Cpu, ShieldCheck, Timer, Zap } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { cn } from "@/lib/utils";
import { TreatmentPremiumSectionFrame } from "@/components/sections/treatment-premium/treatment-premium-section-frame";
import { TreatmentPremiumParallaxTitle } from "@/components/sections/treatment-premium/treatment-premium-parallax-title";

const ICON_MAP = {
  technology: Cpu,
  painless: ShieldCheck,
  "single-sitting": Timer,
} as const;

type Usp = {
  id: string;
  title: string;
  detail: string;
  tone: "blue" | "teal" | "gold";
};

type Props = {
  usps: readonly Usp[];
  sectionTag?: string;
};

export function TreatmentPremiumUspSection({ usps, sectionTag = "03" }: Props) {
  return (
    <section className="relative" aria-labelledby="treatment-usp-heading">
      <TreatmentPremiumSectionFrame sectionTag={sectionTag} tone="cream" innerClassName="!pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#04437f]/12 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0d9488]">
            <Zap className="h-3.5 w-3.5" aria-hidden />
            Why iLUMNA
          </span>
          <TreatmentPremiumParallaxTitle
            id="treatment-usp-heading"
            align="center"
            className="text-xl font-extrabold text-[#0d1b3e] sm:text-2xl"
          >
            Treatment highlights
          </TreatmentPremiumParallaxTitle>
        </motion.div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-24px" }}
          className="grid list-none gap-4 p-0 sm:grid-cols-3"
        >
          {usps.map((usp) => {
            const Icon = ICON_MAP[usp.id as keyof typeof ICON_MAP] ?? ShieldCheck;
            const showStat = usp.id === "single-sitting";
            return (
              <motion.li
                key={usp.id}
                variants={fadeUp}
                whileHover={{ y: -8, transition: { type: "spring", stiffness: 320, damping: 22 } }}
                className={cn(
                  "treatment-premium-usp relative overflow-hidden rounded-[1.5rem] border-2 p-6 shadow-[0_20px_48px_-28px_rgba(4,67,127,0.35)]",
                  `treatment-premium-usp--${usp.tone}`,
                )}
              >
                {showStat && (
                  <p className="treatment-premium-usp-stat text-4xl font-black leading-none" aria-hidden>
                    40
                    <span className="text-2xl">min</span>
                  </p>
                )}
                <motion.span
                  className={cn(
                    "mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border bg-white shadow-sm",
                    showStat ? "mt-3" : "mt-0",
                  )}
                  whileHover={{ rotate: [-3, 3, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <Icon className="h-6 w-6 text-[#04437f]" strokeWidth={2.25} aria-hidden />
                </motion.span>
                <h3 className="text-base font-extrabold leading-snug text-[#0d1b3e]">{usp.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{usp.detail}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </TreatmentPremiumSectionFrame>
    </section>
  );
}