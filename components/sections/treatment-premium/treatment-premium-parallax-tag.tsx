"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Light watermark on dark hero vs dark on light sections */
  tone?: "light" | "dark";
};

/** Oversized section index — parallax scale + drift */
export function TreatmentPremiumParallaxTag({ children, className, tone = "dark" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [0.75, 1.12, 1.05]);
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [24, -36]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], reduceMotion ? [1, 1, 1] : [0.04, 0.08, 0.05]);

  return (
    <motion.span
      ref={ref}
      style={{ scale, y, opacity }}
      className={cn(
        "treatment-premium-parallax-tag pointer-events-none absolute font-black leading-none",
        tone === "light" ? "text-white/[0.07]" : "treatment-premium-section-tag",
        className,
      )}
      aria-hidden
    >
      {children}
    </motion.span>
  );
}