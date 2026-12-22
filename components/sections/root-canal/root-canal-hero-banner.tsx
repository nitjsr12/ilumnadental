"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  rootCanalDescription,
  rootCanalHero,
  rootCanalMediaAssets,
} from "@/data/root-canal-treatment-page";
import { RootCanalWhatsAppCta } from "@/components/sections/root-canal/root-canal-whatsapp-cta";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";

export function RootCanalHeroBanner() {
  const reduceMotion = useReducedMotion();
  const media = rootCanalMediaAssets.hero;
  const heroRef = useRef<HTMLElement>(null);
  const trustLabels = rootCanalDescription.highlights.slice(0, 3).map((h) => h.label);

  return (
    <section
      ref={heroRef}
      id="root-canal-hero-banner"
      className="invisalign-hero-banner relative overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem]"
      aria-labelledby="root-canal-hero-title"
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

      <div className="relative z-[1] grid items-center gap-6 px-5 py-7 sm:gap-8 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,35rem)_minmax(0,1fr)] lg:gap-10 lg:px-12 lg:py-10">
        <span
          className="pointer-events-none absolute right-5 top-4 hidden text-[4.5rem] font-black leading-none text-white/[0.06] sm:block lg:right-9 lg:top-6"
          aria-hidden
        >
          01
        </span>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7ee8c6] backdrop-blur-sm">
            {rootCanalHero.eyebrow}
          </p>
          <div className="mt-3">
            <AnimatedSectionTitle
              as="h1"
              id="root-canal-hero-title"
              variant="hero"
              parallaxRootRef={heroRef}
              mountDelay={0.05}
              className="invisalign-display-title text-[clamp(1.85rem,4vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight text-white"
            >
              {rootCanalHero.h1}
            </AnimatedSectionTitle>
          </div>
          <p className="mt-3 text-lg font-semibold text-[#7ee8c6] sm:text-xl">
            {rootCanalHero.tagline}
          </p>
          <span className="invisalign-hero-accent" aria-hidden />
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/88 sm:text-lg">
            {rootCanalHero.subheading}
          </p>
          <ul className="invisalign-hero-trust m-0 list-none p-0" aria-label="Key benefits">
            {trustLabels.map((label) => (
              <li key={label} className="invisalign-hero-trust-chip">
                {label}
              </li>
            ))}
          </ul>
          <RootCanalWhatsAppCta className="hero-cta-on-dark mt-6 w-full !px-8 py-3.5 text-[0.9375rem] sm:w-auto">
            {rootCanalHero.cta}
          </RootCanalWhatsAppCta>

          <dl className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-3 sm:gap-4">
            {rootCanalHero.stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#7ee8c6]/90">
                  {stat.label}
                </dt>
                <dd className="mt-0.5 text-xs font-semibold leading-snug text-white sm:text-[0.8125rem]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="invisalign-hero-banner-media relative mx-auto w-[min(100%,18rem)] sm:w-[21rem] lg:w-[24rem]"
        >
          <div className="invisalign-hero-media-frame relative aspect-square overflow-hidden rounded-[1.35rem] border border-white/25 bg-white shadow-[0_24px_48px_-22px_rgba(0,0,0,0.55)]">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              priority
              sizes="(max-width: 1024px) 75vw, 384px"
              className="object-contain object-center p-2.5"
            />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#7ee8c6]" aria-hidden />
            Rotary Precision · Single-Sitting Relief
          </div>
        </motion.div>
      </div>
    </section>
  );
}
