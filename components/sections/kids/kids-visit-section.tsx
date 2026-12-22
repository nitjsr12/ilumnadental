"use client";

import { motion, useReducedMotion } from "motion/react";
import { kidsVisitReasons } from "@/data/kids-page";
import { KidsIconSlot } from "@/components/sections/kids/kids-icon-slot";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";
import { fadeUp, staggerContainer } from "@/components/animations/variants";

const CARD_TONES = ["teal", "sky", "gold", "violet", "teal", "sky"] as const;

export function KidsVisitSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="kids-visit" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-[#fffbf7] px-5 py-8 shadow-[0_28px_60px_-36px_rgba(4,67,127,0.2)] sm:px-8 sm:py-10 lg:rounded-[2rem] lg:px-10"
      >
        <div aria-hidden className="invisalign-compare-mesh pointer-events-none absolute inset-0" />

        <div className="relative z-[1] mx-auto max-w-3xl text-center">
          <p className="invisalign-section-eyebrow">{kidsVisitReasons.eyebrow}</p>
          <div className="mt-3">
            <AnimatedSectionTitle
              as="h2"
              align="center"
              className="invisalign-display-title text-[clamp(1.5rem,2.8vw,2.15rem)] font-extrabold text-[#0d1b3e]"
            >
              {kidsVisitReasons.title}
            </AnimatedSectionTitle>
          </div>
          <span className="invisalign-title-accent !mt-3" aria-hidden />
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {kidsVisitReasons.subheading}
          </p>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-[1] mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3"
        >
          {kidsVisitReasons.items.map((item, i) => {
            const tone = CARD_TONES[i % CARD_TONES.length];
            return (
              <motion.li key={item.id} variants={fadeUp}>
                <motion.div
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="invisalign-desc-card group flex h-full items-center gap-3 rounded-[1.15rem] border px-4 py-4 sm:gap-4 sm:px-5"
                >
                  <KidsIconSlot
                    id={item.id}
                    variant={tone}
                    className="!h-12 !w-12 !rounded-2xl"
                  />
                  <span className="text-sm font-extrabold leading-snug text-[#0d1b3e] sm:text-[0.95rem]">
                    {item.label}
                  </span>
                </motion.div>
              </motion.li>
            );
          })}
        </motion.ul>
      </motion.div>
    </section>
  );
}
