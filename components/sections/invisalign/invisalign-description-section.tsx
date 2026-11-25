"use client";

import { motion, useReducedMotion } from "motion/react";
import { invisalignDescription } from "@/data/invisalign-page";
import { InvisalignIconSlot } from "@/components/sections/invisalign/invisalign-icon-slot";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
export function InvisalignDescriptionSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="invisalign-description" className="invisalign-desc-section relative">
      <span
        className="invisalign-section-tag pointer-events-none absolute right-0 top-0 hidden text-[4.5rem] font-black leading-none text-[#04437f]/[0.06] lg:block"
        aria-hidden
      >
        02
      </span>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="invisalign-desc-panel overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-white px-6 py-10 shadow-[0_28px_60px_-36px_rgba(4,67,127,0.2)] sm:px-10 sm:py-12 lg:rounded-[2rem]"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="invisalign-display-title text-[clamp(1.5rem,2.8vw,2.15rem)] font-extrabold text-[#0d1b3e]">
            {invisalignDescription.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">{invisalignDescription.subheading}</p>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4"
        >
          {invisalignDescription.highlights.map((item, i) => (
            <motion.li
              key={item.id}
              variants={fadeUp}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="invisalign-desc-card rounded-2xl border border-[#04437f]/10 p-5 text-center shadow-sm"
            >
              <InvisalignIconSlot id={item.id} className="mx-auto !h-12 !w-12" />
              <p className="mt-4 text-sm font-bold leading-snug text-[#0d1b3e]">{item.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}