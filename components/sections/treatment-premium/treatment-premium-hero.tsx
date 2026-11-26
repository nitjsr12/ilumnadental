"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { TreatmentPremiumParallaxTag } from "@/components/sections/treatment-premium/treatment-premium-parallax-tag";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";
import { Button } from "@/components/ui/button";
import { InvisalignMediaSlot } from "@/components/sections/invisalign/invisalign-media-slot";

type HeroMedia = {
  src?: string;
  kind?: "gif" | "image";
  alt: string;
  label: string;
  poster?: string;
};

type Props = {
  eyebrow: string;
  h1: string;
  subheading: string;
  cta: string;
  media: HeroMedia;
  sectionTag?: string;
};

export function TreatmentPremiumHero({
  eyebrow,
  h1,
  subheading,
  cta,
  media,
  sectionTag = "01",
}: Props) {
  const reduceMotion = useReducedMotion();
  const hasGif = Boolean(media.src);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -48]);
  const gridY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -24]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -20]);
  const mediaY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 56]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1, 0.94]);

  return (
    <section
      ref={heroRef}
      className="treatment-premium-hero relative overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem]"
      aria-labelledby="treatment-premium-hero-title"
    >
      <motion.div aria-hidden style={{ y: bgY }} className="treatment-premium-hero-bg absolute inset-0 will-change-transform" />
      <motion.div
        aria-hidden
        style={{ y: gridY }}
        className="treatment-premium-hero-grid absolute inset-0 opacity-60 will-change-transform"
      />
      {!reduceMotion && (
        <>
          <div aria-hidden className="treatment-premium-hero-orb treatment-premium-hero-orb--a" />
          <div aria-hidden className="treatment-premium-hero-orb treatment-premium-hero-orb--b" />
        </>
      )}

      <TreatmentPremiumParallaxTag
        tone="light"
        className="right-6 top-6 hidden text-[4.5rem] sm:block"
      >
        {sectionTag}
      </TreatmentPremiumParallaxTag>

      <div className="relative z-[1] grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-2 lg:gap-14">
        <motion.div
          style={{ y: contentY }}
          initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="will-change-transform"
        >
          <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7ee8c6] backdrop-blur-sm">
            {eyebrow}
          </p>
          <div className="mt-4">
            <AnimatedSectionTitle
              as="h1"
              id="treatment-premium-hero-title"
              variant="hero"
              parallaxRootRef={heroRef}
              mountDelay={0.06}
              className="treatment-premium-display-title treatment-premium-hero-title text-[clamp(1.75rem,3.5vw,2.6rem)] font-extrabold leading-[1.1] text-white"
            >
              {h1}
            </AnimatedSectionTitle>
          </div>
          <span className="treatment-premium-hero-accent" aria-hidden />
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/88 sm:text-lg">{subheading}</p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <Button href="/book-appointment" showArrow variant="onDark" className="mt-8 w-full !px-8 sm:w-auto">
              {cta}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: mediaY, scale: mediaScale }}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md will-change-transform lg:max-w-lg"
        >
          <motion.div
            aria-hidden
            className="treatment-premium-media-ring pointer-events-none absolute -inset-[3px]"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative z-[1] overflow-hidden rounded-[1.25rem] border border-white/25 bg-[#dff4ec] p-2 shadow-2xl sm:p-3">
            {hasGif ? (
              // eslint-disable-next-line @next/next/no-img-element -- animated GIF (matches Invisalign hero)
              <img
                src={media.src}
                alt={media.alt}
                width={507}
                height={507}
                className="mx-auto block h-auto w-full max-w-[507px] rounded-xl object-contain"
                loading="eager"
                decoding="async"
              />
            ) : media.poster ? (
              <motion.div
                animate={reduceMotion ? undefined : { scale: [1, 1.03, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={media.poster}
                  alt={media.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 90vw, 480px"
                  priority
                />
              </motion.div>
            ) : (
              <InvisalignMediaSlot
                id="treatment-hero-slot"
                label={media.label}
                kind={media.kind ?? "gif"}
                aspect="square"
                tone="dark"
                className="rounded-xl"
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}