"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { rootCanalFinalCta } from "@/data/root-canal-treatment-page";
import { RootCanalWhatsAppCta } from "@/components/sections/root-canal/root-canal-whatsapp-cta";
import { siteConfig } from "@/lib/site-config";

export function RootCanalFinalCta() {
  const reduceMotion = useReducedMotion();
  const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;

  return (
    <motion.section
      id="root-canal-cta"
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
        Fast, gentle relief
      </p>
      <h2 className="invisalign-display-title relative mx-auto mt-3 max-w-2xl text-xl font-extrabold sm:text-2xl lg:text-[1.75rem]">
        {rootCanalFinalCta.heading}
      </h2>
      <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
        {rootCanalFinalCta.description}
      </p>
      <span
        className="relative mx-auto mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-[#7ee8c6] to-[#f5d76e]"
        aria-hidden
      />
      <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <RootCanalWhatsAppCta className="hero-cta-on-dark !px-10 !py-4 text-[0.9375rem]">
          {rootCanalFinalCta.cta}
        </RootCanalWhatsAppCta>
        <Link
          href={phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          <Phone className="h-4 w-4" aria-hidden />
          {rootCanalFinalCta.phoneLabel}
        </Link>
      </div>
    </motion.section>
  );
}
