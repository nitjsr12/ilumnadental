"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { kidsServices } from "@/data/kids-page";
import { KidsIconSlot } from "@/components/sections/kids/kids-icon-slot";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

const CARD_TONES = ["teal", "sky", "gold", "violet", "teal", "sky"] as const;

export function KidsServicesSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = kidsServices.items[activeIndex] ?? kidsServices.items[0];

  return (
    <section id="kids-services" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-white px-5 py-8 shadow-[0_28px_60px_-36px_rgba(4,67,127,0.2)] sm:px-8 sm:py-10 lg:rounded-[2rem] lg:px-10"
      >
        <div aria-hidden className="invisalign-desc-mesh pointer-events-none absolute inset-0" />

        <div className="relative z-[1] mx-auto max-w-3xl text-center">
          <p className="invisalign-section-eyebrow">{kidsServices.eyebrow}</p>
          <div className="mt-3">
            <AnimatedSectionTitle
              as="h2"
              align="center"
              className="invisalign-display-title text-[clamp(1.5rem,2.8vw,2.15rem)] font-extrabold text-[#0d1b3e]"
            >
              {kidsServices.title}
            </AnimatedSectionTitle>
          </div>
          <span className="invisalign-title-accent !mt-3" aria-hidden />
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {kidsServices.subheading}
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-[1] mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {kidsServices.items.map((item, i) => {
            const selected = i === activeIndex;
            const tone = CARD_TONES[i % CARD_TONES.length];

            return (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeUp}
                onClick={() => setActiveIndex(i)}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                aria-pressed={selected}
                className={cn(
                  "invisalign-desc-card group flex h-full items-start gap-3 rounded-[1.15rem] border px-4 py-4 text-left sm:gap-4 sm:px-5",
                  `invisalign-desc-card--${tone}`,
                  selected && "invisalign-desc-card--active",
                )}
              >
                <KidsIconSlot
                  id={item.id}
                  variant={tone}
                  className={cn(
                    "!h-12 !w-12 !rounded-2xl transition-transform duration-300",
                    selected && "scale-105",
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold leading-snug text-[#0d1b3e] sm:text-[0.95rem]">
                    {item.heading}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#64748b] sm:text-[0.8125rem]">
                    {item.description}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        <p className="relative z-[1] mt-5 text-center text-sm font-semibold text-[#0d9488]">
          {active.heading}: {active.description}
        </p>
      </motion.div>
    </section>
  );
}
