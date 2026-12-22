"use client";

import { motion, useReducedMotion } from "motion/react";
import { invisalignFinalCta } from "@/data/invisalign-page";
import { InvisalignWhatsAppCta } from "@/components/sections/invisalign/invisalign-whatsapp-cta";

export function InvisalignFinalCta() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="invisalign-cta"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="invisalign-final-cta relative overflow-hidden rounded-[1.75rem] px-6 py-14 text-center text-white sm:px-10 sm:py-16 lg:rounded-[2.25rem]"
    >
      <div aria-hidden className="invisalign-process-close-bg absolute inset-0" />
      <div aria-hidden className="invisalign-hero-banner-grid absolute inset-0 opacity-30" />
      <motion.div
        aria-hidden
        className="invisalign-process-close-shine pointer-events-none absolute inset-0"
        animate={
          reduceMotion
            ? undefined
            : {
                x: ["-120%", "120%"],
                transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 },
              }
        }
      />
      <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-[#7ee8c6]">
        Start your journey
      </p>
      <h2 className="invisalign-display-title relative mx-auto mt-3 max-w-2xl text-xl font-extrabold sm:text-2xl lg:text-[1.75rem]">
        {invisalignFinalCta.heading}
      </h2>
      <span className="relative mx-auto mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-[#7ee8c6] to-[#f5d76e]" aria-hidden />
      <InvisalignWhatsAppCta className="hero-cta-on-dark relative mt-8 !px-10 !py-4 text-[0.9375rem]">
        {invisalignFinalCta.cta}
      </InvisalignWhatsAppCta>
    </motion.section>
  );
}