"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { kidsDescription, kidsHero, kidsMediaAssets } from "@/data/kids-page";
import { KidsWhatsAppCta } from "@/components/sections/kids/kids-whatsapp-cta";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";

export function KidsHeroBanner() {
  const reduceMotion = useReducedMotion();
  const media = kidsMediaAssets.hero;
  const heroRef = useRef<HTMLElement>(null);
  const trustLabels = kidsDescription.highlights.slice(0, 3).map((h) => h.label);

  return (
    <section
      ref={heroRef}
      id="kids-hero"
      className="invisalign-hero-banner relative overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem]"
      aria-labelledby="kids-hero-title"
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

      <div className="relative z-[1] grid items-center gap-5 px-5 py-6 sm:gap-7 sm:px-8 sm:py-7 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-8 lg:px-12 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7ee8c6] backdrop-blur-sm">
            {kidsHero.eyebrow}
          </p>
          <div className="mt-3">
            <AnimatedSectionTitle
              as="h1"
              id="kids-hero-title"
              variant="hero"
              parallaxRootRef={heroRef}
              mountDelay={0.05}
              className="invisalign-display-title text-[clamp(1.85rem,4vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight text-white"
            >
              {kidsHero.h1}
            </AnimatedSectionTitle>
          </div>
          <p className="mt-3 text-lg font-semibold text-[#7ee8c6] sm:text-xl">{kidsHero.tagline}</p>
          <span className="invisalign-hero-accent" aria-hidden />
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/88 sm:text-lg">
            {kidsHero.subheading}
          </p>
          <ul className="invisalign-hero-trust m-0 list-none p-0" aria-label="Key benefits">
            {trustLabels.map((label) => (
              <li key={label} className="invisalign-hero-trust-chip">
                {label}
              </li>
            ))}
          </ul>
          <KidsWhatsAppCta className="hero-cta-on-dark mt-6 !px-8 py-3.5 text-[0.9375rem] sm:w-auto w-full">
            {kidsHero.cta}
          </KidsWhatsAppCta>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="invisalign-hero-banner-media relative mx-auto w-[min(100%,16.5rem)] sm:w-[18.5rem] lg:w-[21.5rem]"
        >
          <div className="invisalign-hero-media-frame relative aspect-square overflow-hidden rounded-[1.15rem] border border-white/20 bg-white shadow-[0_20px_40px_-24px_rgba(0,0,0,0.55)]">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              priority
              sizes="(max-width: 1024px) 70vw, 344px"
              className="object-contain object-center p-3"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
