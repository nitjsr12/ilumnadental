"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { TreatmentPremiumParallaxTag } from "@/components/sections/treatment-premium/treatment-premium-parallax-tag";

type Props = {
  children: React.ReactNode;
  sectionTag?: string;
  className?: string;
  innerClassName?: string;
  tone?: "cream" | "white";
};

/** Rounded arena with optional watermark index, mesh, and scroll reveal */
export function TreatmentPremiumSectionFrame({
  children,
  sectionTag,
  className,
  innerClassName,
  tone = "cream",
}: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const meshY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -18]);
  const dotsY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-12, 12]);

  return (
    <motion.div
      ref={frameRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "treatment-premium-section-frame relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 lg:rounded-[2.25rem]",
        tone === "cream" ? "treatment-premium-section-frame--cream" : "treatment-premium-section-frame--white",
        className,
      )}
    >
      {sectionTag ? (
        <TreatmentPremiumParallaxTag className="right-5 top-5 z-[1] hidden text-[4rem] sm:block lg:right-8 lg:top-7">
          {sectionTag}
        </TreatmentPremiumParallaxTag>
      ) : null}
      <motion.div aria-hidden style={{ y: meshY }} className="treatment-premium-section-mesh pointer-events-none absolute inset-0 will-change-transform" />
      <motion.div aria-hidden style={{ y: dotsY }} className="treatment-premium-section-dots pointer-events-none absolute inset-0 will-change-transform" />
      <div className={cn("relative z-[2] px-5 py-10 sm:px-8 sm:py-12", innerClassName)}>{children}</div>
    </motion.div>
  );
}