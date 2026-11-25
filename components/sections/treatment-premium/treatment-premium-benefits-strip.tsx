"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { fadeUp, staggerContainer } from "@/components/animations/variants";

type Props = {
  items: readonly string[];
};

export function TreatmentPremiumBenefitsStrip({ items }: Props) {
  if (!items.length) return null;

  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-24px" }}
      className="mt-8 grid list-none gap-3 p-0 sm:grid-cols-3"
    >
      {items.map((b) => (
        <motion.li
          key={b}
          variants={fadeUp}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          className="treatment-premium-benefit-card group flex gap-3 rounded-2xl border border-[#04437f]/10 bg-white/90 px-4 py-4 shadow-[0_16px_40px_-32px_rgba(4,67,127,0.35)] sm:flex-col sm:items-start"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e0f2fe] to-[#ecfdf5] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Check className="h-5 w-5 text-[#0d9488]" strokeWidth={2.5} aria-hidden />
          </span>
          <span className="text-sm font-bold leading-snug text-[#0d1b3e]">{b}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}