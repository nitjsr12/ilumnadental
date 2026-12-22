"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { bracesDescription } from "@/data/braces-page";
import { BracesIconSlot } from "@/components/sections/braces/braces-icon-slot";
import { InvisalignMediaSlot } from "@/components/sections/invisalign/invisalign-media-slot";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

const CARD_TONES = ["teal", "sky", "gold", "violet"] as const;

function BenefitVisual({
  src,
  alt,
  label,
  kind,
  fit = "cover",
}: {
  src?: string;
  alt: string;
  label: string;
  kind: "image" | "gif";
  fit?: "cover" | "contain";
}) {
  if (!src) {
    return (
      <InvisalignMediaSlot
        id="braces-benefit-visual"
        label={label}
        alt={alt}
        kind={kind}
        aspect="square"
        className="h-full min-h-[14rem] !rounded-[1.25rem]"
      />
    );
  }

  if (kind === "gif") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- animated GIF
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain object-center p-3"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 1024px) 92vw, 480px"
      className={fit === "contain" ? "object-contain object-center" : "object-cover object-center"}
    />
  );
}

export function BracesDescriptionSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = bracesDescription.highlights[activeIndex] ?? bracesDescription.highlights[0];

  return (
    <section id="braces-description" className="invisalign-desc-section relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="invisalign-desc-panel relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-white px-5 py-7 shadow-[0_28px_60px_-36px_rgba(4,67,127,0.2)] sm:px-8 sm:py-8 lg:rounded-[2rem] lg:px-10"
      >
        <span
          className="invisalign-section-tag pointer-events-none absolute right-5 top-4 hidden text-[4.5rem] font-black leading-none text-[#04437f]/[0.06] sm:block lg:right-9 lg:top-6"
          aria-hidden
        >
          02
        </span>
        <div aria-hidden className="invisalign-desc-orb invisalign-desc-orb--a" />
        <div aria-hidden className="invisalign-desc-orb invisalign-desc-orb--b" />
        <div aria-hidden className="invisalign-desc-mesh pointer-events-none absolute inset-0" />

        <div className="relative z-[1] mx-auto max-w-3xl text-center">
          <p className="invisalign-section-eyebrow">Orthodontic care</p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3"
          >
            <AnimatedSectionTitle
              as="h2"
              align="center"
              className="invisalign-display-title text-[clamp(1.5rem,2.8vw,2.15rem)] font-extrabold text-[#0d1b3e]"
            >
              {bracesDescription.title}
            </AnimatedSectionTitle>
          </motion.div>
          <span className="invisalign-title-accent !mt-3" aria-hidden />
          <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
            {bracesDescription.subheading}
          </p>
        </div>

        <div className="relative z-[1] mt-6 grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="invisalign-desc-visual relative min-h-0 flex-1 overflow-hidden rounded-[1.35rem] border border-[#04437f]/10 bg-[#f8fafc] shadow-[0_28px_56px_-32px_rgba(4,67,127,0.35)]">
              <div className="relative aspect-[5/4] h-full min-h-[16rem] lg:aspect-auto lg:min-h-[22rem]">
                <motion.div
                  key={active.id}
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <BenefitVisual
                    src={active.media.src}
                    alt={active.media.alt}
                    label={active.media.label}
                    kind={active.media.kind}
                    fit={active.media.fit}
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#021a33]/75 via-[#021a33]/25 to-transparent px-4 pb-4 pt-14">
                  <p className="text-sm font-bold text-white sm:text-base">{active.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">{active.detail}</p>
                </div>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {bracesDescription.highlights.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "invisalign-desc-thumb relative overflow-hidden rounded-xl border",
                    i === activeIndex
                      ? "border-[#0d9488] ring-2 ring-[#0d9488]/25"
                      : "border-[#04437f]/10",
                  )}
                  aria-label={`Show ${item.label}`}
                >
                  {item.media.src && item.media.kind === "image" ? (
                    <Image
                      src={item.media.src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : item.media.src && item.media.kind === "gif" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.media.src} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full items-center justify-center bg-[#f0f8ff] text-[0.6rem] font-bold uppercase tracking-wide text-[#1781be]">
                      Slot
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex h-full flex-col lg:col-span-7"
            role="tablist"
            aria-label="Braces benefits"
          >
            <ul className="grid list-none gap-2.5 p-0 lg:h-full lg:flex-1 lg:grid-rows-4">
              {bracesDescription.highlights.map((item, i) => {
                const selected = i === activeIndex;
                const tone = CARD_TONES[i % CARD_TONES.length];

                return (
                  <motion.li key={item.id} variants={fadeUp} className="min-h-0">
                    <motion.button
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      id={`braces-benefit-${item.id}`}
                      onClick={() => setActiveIndex(i)}
                      onMouseEnter={() => setActiveIndex(i)}
                      onFocus={() => setActiveIndex(i)}
                      whileHover={reduceMotion ? undefined : { x: 4 }}
                      className={cn(
                        "invisalign-desc-card group flex h-full w-full items-center gap-3 rounded-[1.15rem] border px-4 py-3.5 text-left sm:gap-4 sm:px-5",
                        `invisalign-desc-card--${tone}`,
                        selected && "invisalign-desc-card--active",
                      )}
                    >
                      <BracesIconSlot
                        id={item.id}
                        variant={tone}
                        className={cn(
                          "!h-12 !w-12 !rounded-2xl transition-transform duration-300",
                          selected && "scale-105",
                        )}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-extrabold leading-snug text-[#0d1b3e] sm:text-[0.95rem]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-[#64748b] sm:text-[0.8125rem]">
                          {selected ? item.detail : item.description}
                        </span>
                      </span>
                      <ChevronRight
                        className={cn(
                          "h-5 w-5 shrink-0 transition-transform duration-300",
                          selected ? "translate-x-0.5 text-[#0d9488]" : "text-[#94a3b8]",
                        )}
                        aria-hidden
                      />
                    </motion.button>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}