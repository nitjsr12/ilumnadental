"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { TreatmentPremiumParallaxTag } from "@/components/sections/treatment-premium/treatment-premium-parallax-tag";
import { TreatmentPremiumParallaxTitle } from "@/components/sections/treatment-premium/treatment-premium-parallax-title";

type Props = {
  heading: string;
  cta: string;
  href?: string;
  sectionTag?: string;
};

export function TreatmentPremiumFinalCta({ heading, cta, href = "/book-appointment", sectionTag = "05" }: Props) {
  const reduceMotion = useReducedMotion();
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "center center"],
  });
  const bandY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [40, 0]);
  const headingExtraScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.9, 1.05]);

  return (
    <motion.div
      ref={bandRef}
      style={{ y: bandY }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="treatment-premium-final-cta relative rounded-[1.75rem] px-6 py-12 text-center sm:px-10 sm:py-14 lg:rounded-[2.25rem]"
    >
      {!reduceMotion && <div aria-hidden className="treatment-premium-final-cta-shine" />}
      <TreatmentPremiumParallaxTag tone="light" className="right-6 top-6 hidden text-[4rem] sm:block">
        {sectionTag}
      </TreatmentPremiumParallaxTag>
      <motion.div style={{ scale: headingExtraScale }} className="relative will-change-transform">
        <TreatmentPremiumParallaxTitle
          as="h2"
          align="center"
          className="text-xl font-extrabold text-white sm:text-2xl"
        >
          {heading}
        </TreatmentPremiumParallaxTitle>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, type: "spring", stiffness: 280, damping: 22 }}
        className="relative mt-6 flex justify-center"
      >
        <Link href={href} className="treatment-premium-cta-btn">
          <span className="treatment-premium-cta-btn__label">{cta}</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden />
        </Link>
      </motion.div>
    </motion.div>
  );
}