"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PageBannerKey } from "@/lib/images";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";

export type PageHeroProps = {
  eyebrow: string;
  title: string;
  /** Subtle accent variant (no photo — gradient only) */
  banner?: PageBannerKey;
  className?: string;
};

const bannerAccent: Record<PageBannerKey, string> = {
  default: "page-hero-banner--default",
  about: "page-hero-banner--about",
  treatments: "page-hero-banner--treatments",
  treatment: "page-hero-banner--treatments",
  blog: "page-hero-banner--blog",
  blogPost: "page-hero-banner--blog",
  contact: "page-hero-banner--contact",
  bookAppointment: "page-hero-banner--book",
  patientStories: "page-hero-banner--stories",
};

export function PageHero({
  eyebrow,
  title,
  banner = "default",
  className,
}: PageHeroProps) {
  const accent = bannerAccent[banner] ?? bannerAccent.default;
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -36]);
  const gridY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -20]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -12]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "page-hero-banner relative min-h-[11.5rem] overflow-hidden border-b border-[#04437f]/20 sm:min-h-[12.5rem]",
        accent,
        className,
      )}
    >
      <motion.div aria-hidden style={{ y: bgY }} className="page-hero-banner-bg absolute inset-0 will-change-transform" />
      <motion.div aria-hidden style={{ y: gridY }} className="page-hero-banner-grid absolute inset-0 will-change-transform" />
      <div aria-hidden className="page-hero-banner-scrim" />
      <div aria-hidden className="page-hero-banner-orb page-hero-banner-orb--a" />
      <div aria-hidden className="page-hero-banner-orb page-hero-banner-orb--b" />

      <motion.div
        style={{ y: contentY }}
        className="page-hero-banner-content hero-page-gutter flex flex-col justify-end py-10 will-change-transform sm:py-11 lg:py-12"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="page-hero-banner-eyebrow mb-4 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#f5d76e]" strokeWidth={2} aria-hidden />
          {eyebrow}
        </motion.div>
        <AnimatedSectionTitle
          as="h1"
          variant="hero"
          parallaxRootRef={sectionRef}
          mountDelay={0.08}
          className="page-hero-banner-title max-w-3xl text-[clamp(1.625rem,3.25vw,2.65rem)] font-extrabold leading-[1.12] tracking-tight"
        >
          {title}
        </AnimatedSectionTitle>
        <motion.div
          initial={{ scaleX: 0, opacity: 0.5 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="page-hero-banner-rule mt-5 h-1 w-28 max-w-[40%] origin-left rounded-full"
          aria-hidden
        />
      </motion.div>
    </section>
  );
}