"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

type Variant = "scroll-reveal" | "hero";

type Props = {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
  id?: string;
  align?: "left" | "center";
  /** scroll-reveal: scale in when section enters view. hero: load + parallax on scroll away */
  variant?: Variant;
  /** Required for hero variant — the banner/hero section element */
  parallaxRootRef?: RefObject<HTMLElement | null>;
  mountDelay?: number;
};

/**
 * Headlines that grow into place (scale + lift). Used site-wide for consistent motion.
 */
export function AnimatedSectionTitle({
  as: Tag = "h2",
  children,
  className,
  id,
  align = "left",
  variant = "scroll-reveal",
  parallaxRootRef,
  mountDelay = 0,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const enterProgress = useScroll({
    target: wrapRef,
    offset: ["start 0.9", "start 0.42"],
  });

  const enterScale = useTransform(
    enterProgress.scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [0.82, 1],
  );
  const enterY = useTransform(enterProgress.scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [32, 0]);
  const enterOpacity = useTransform(
    enterProgress.scrollYProgress,
    [0, 0.45, 1],
    reduceMotion ? [1, 1, 1] : [0.2, 0.75, 1],
  );
  const enterBlur = useTransform(enterProgress.scrollYProgress, [0, 1], reduceMotion ? ["0px", "0px"] : ["6px", "0px"]);

  const heroProgress = useScroll({
    target: parallaxRootRef ?? wrapRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroProgress.scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1, 1.14]);

  const origin = align === "center" ? "center center" : "left center";
  const isHero = variant === "hero";

  return (
    <div
      ref={wrapRef}
      className={cn("animated-section-title-wrap", align === "center" && "text-center")}
    >
      {isHero ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.72, delay: mountDelay, ease: [0.22, 1, 0.36, 1] }}
          className="animated-section-title-inner will-change-transform"
        >
          <motion.div style={{ scale: heroScale, transformOrigin: origin }} className="will-change-transform">
            <motion.div
              initial={reduceMotion ? false : { scale: 0.84 }}
              animate={reduceMotion ? undefined : { scale: 1 }}
              transition={{ duration: 0.72, delay: mountDelay, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: origin }}
            >
              <Tag id={id} className={cn("animated-section-title", className)}>
                {children}
              </Tag>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          style={{
            scale: enterScale,
            y: enterY,
            opacity: enterOpacity,
            filter: enterBlur,
            transformOrigin: origin,
          }}
          className="animated-section-title-inner will-change-transform"
        >
          <Tag id={id} className={cn("animated-section-title", className)}>
            {children}
          </Tag>
        </motion.div>
      )}
    </div>
  );
}

/** Optional hook for custom hero layers sharing the same scroll progress */
export function useHeroTitleParallax(rootRef: RefObject<HTMLElement | null>) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"],
  });
  const y: MotionValue<number> = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -18]);
  return { scrollYProgress, y };
}