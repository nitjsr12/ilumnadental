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
      className="invisalign-final-cta relative overflow-hidden rounded-[1.75rem] px-6 py-14 text-center text-white sm:px-10 sm:py-16"
    >
      <div aria-hidden className="invisalign-process-close-bg absolute inset-0" />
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
      <h2 className="relative mx-auto max-w-2xl text-xl font-extrabold sm:text-2xl">
        {invisalignFinalCta.heading}
      </h2>
      <InvisalignWhatsAppCta className="relative mt-8 !bg-white !px-10 !py-4 !text-[#04437f] shadow-xl hover:!bg-[#f0fdfa]">
        {invisalignFinalCta.cta}
      </InvisalignWhatsAppCta>
    </motion.section>
  );
}