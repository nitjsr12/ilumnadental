"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { invisalignDescription, invisalignHero, invisalignMediaAssets } from "@/data/invisalign-page";
import { InvisalignWhatsAppCta } from "@/components/sections/invisalign/invisalign-whatsapp-cta";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";

export function InvisalignHeroBanner() {
  const reduceMotion = useReducedMotion();
  const gif = invisalignMediaAssets["invisalign-hero"];
  const heroRef = useRef<HTMLElement>(null);
  const trustLabels = invisalignDescription.highlights.slice(0, 3).map((h) => h.label);

  return (
    <section
      ref={heroRef}
      id="invisalign-hero"
      className="invisalign-hero-banner relative overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem]"
      aria-labelledby="invisalign-hero-title"
    >
      <div aria-hidden className="invisalign-hero-banner-bg absolute inset-0" />
      <div aria-hidden className="invisalign-hero-banner-grid absolute inset-0 opacity-50" />
      {!reduceMotion && (
        <>
          <motion.div
            aria-hidden
            className="invisalign-hero-orb invisalign-hero-orb--a"
            animate={{ y: [0, -12, 0], opacity: [0.5, 0.75, 0.5] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="invisalign-hero-orb invisalign-hero-orb--b"
            animate={{ y: [0, 10, 0], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </>
      )}

      <motion.span
        className="invisalign-section-tag pointer-events-none absolute right-6 top-6 z-[2] hidden text-[4.5rem] font-black leading-none text-white/[0.06] sm:block"
        aria-hidden
      >
        01
      </motion.span>

      <div className="relative z-[1] grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-2 lg:gap-14 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7ee8c6] backdrop-blur-sm">
            {invisalignHero.eyebrow}
          </p>
          <div className="mt-4">
            <AnimatedSectionTitle
              as="h1"
              id="invisalign-hero-title"
              variant="hero"
              parallaxRootRef={heroRef}
              mountDelay={0.05}
              className="invisalign-display-title text-[clamp(1.85rem,4vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight text-white"
            >
              {invisalignHero.h1}
            </AnimatedSectionTitle>
          </div>
          <span className="invisalign-hero-accent" aria-hidden />
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/88 sm:text-lg">
            {invisalignHero.subheading}
          </p>
          <ul className="invisalign-hero-trust m-0 list-none p-0" aria-label="Key benefits">
            {trustLabels.map((label) => (
              <li key={label} className="invisalign-hero-trust-chip">
                {label}
              </li>
            ))}
          </ul>
          <InvisalignWhatsAppCta className="hero-cta-on-dark mt-8 !px-8 py-3.5 text-[0.9375rem] sm:w-auto w-full">
            {invisalignHero.cta}
          </InvisalignWhatsAppCta>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="invisalign-hero-banner-media relative mx-auto w-full max-w-md lg:max-w-lg"
        >
          <motion.div
            aria-hidden
            className="invisalign-hero-media-ring pointer-events-none absolute -inset-[3px] rounded-[1.35rem]"
            animate={reduceMotion ? undefined : { rotate: [0, 360] }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative overflow-hidden rounded-[1.25rem] border border-white/25 bg-[#dff4ec] p-2 shadow-2xl sm:p-3">
            {gif.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={gif.src}
                alt={gif.alt}
                width={507}
                height={507}
                className="invisalign-hero-gif mx-auto block h-auto w-full max-w-[507px] rounded-xl"
                loading="eager"
                decoding="async"
              />
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}