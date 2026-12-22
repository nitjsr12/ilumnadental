"use client";

import Image from "next/image";
import { Check, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { implantsTypes } from "@/data/implant-treatment-page";
import { PremiumSectionHeader } from "@/components/ui/premium-section-header";
import { ImplantsWhatsAppCta } from "@/components/sections/implants/implants-whatsapp-cta";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

const TONE_MAP = {
  sky: {
    badge: "bg-[#e0f2fe] text-[#0369a1] border-[#0284c7]/20",
    ring: "hover:border-[#0284c7]/35",
    check: "bg-[#e0f2fe] text-[#0369a1]",
    accentBar: "from-[#04437f] via-[#1781be] to-[#38bdf8]",
    bestForBg: "bg-[#f0f9ff] border-[#bae6fd]/70 text-[#0c4a6e]",
  },
  teal: {
    badge: "bg-[#ccfbf1] text-[#0f766e] border-[#0d9488]/25",
    ring: "hover:border-[#0d9488]/40",
    check: "bg-[#ccfbf1] text-[#0f766e]",
    accentBar: "from-[#0f766e] via-[#0d9488] to-[#2dd4bf]",
    bestForBg: "bg-[#f0fdfa] border-[#99f6e4]/70 text-[#134e4a]",
  },
  violet: {
    badge: "bg-[#ede9fe] text-[#6d28d9] border-[#7c3aed]/20",
    ring: "hover:border-[#7c3aed]/35",
    check: "bg-[#ede9fe] text-[#6d28d9]",
    accentBar: "from-[#4f46e5] via-[#7c3aed] to-[#a78bfa]",
    bestForBg: "bg-[#f5f3ff] border-[#ddd6fe]/70 text-[#4c1d95]",
  },
} as const;

export function ImplantsTypesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="implants-types"
      className="relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-gradient-to-b from-[#f8fcff] via-white to-[#f4fbfa] px-5 py-10 shadow-[0_28px_64px_-38px_rgba(4,67,127,0.2)] sm:px-8 sm:py-12 lg:rounded-[2.25rem] lg:px-10 lg:py-14"
      aria-labelledby="implants-types-heading"
    >
      <span
        className="invisalign-section-tag pointer-events-none absolute right-5 top-5 hidden text-[4.5rem] font-black leading-none text-[#04437f]/[0.06] sm:block lg:right-9 lg:top-7"
        aria-hidden
      >
        03
      </span>
      <div aria-hidden className="invisalign-desc-mesh pointer-events-none absolute inset-0" />

      <div className="relative z-[1] mx-auto max-w-3xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0d9488]/25 bg-[#ecfdf5]/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0d5c4a]">
          <Sparkles className="h-3.5 w-3.5 text-[#0d9488]" aria-hidden />
          {implantsTypes.eyebrow}
        </p>
        <PremiumSectionHeader
          align="center"
          title={implantsTypes.title}
          titleClassName="invisalign-display-title !text-[clamp(1.45rem,2.7vw,2.2rem)] !text-[#0d1b3e]"
          description={implantsTypes.subheading}
          className="!mx-0"
          descriptionClassName="!text-[#475569]"
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="relative z-[1] mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6"
      >
        {implantsTypes.options.map((option) => {
          const tone = TONE_MAP[option.tone];
          const isGif = option.image.src.endsWith(".gif");

          return (
            <motion.article
              key={option.id}
              variants={fadeUp}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#04437f]/10 bg-white shadow-[0_22px_50px_-34px_rgba(4,67,127,0.28)] transition-colors duration-300",
                tone.ring,
              )}
            >
              <span
                aria-hidden
                className={cn("block h-1.5 w-full bg-gradient-to-r", tone.accentBar)}
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                {isGif ? (
                  // eslint-disable-next-line @next/next/no-img-element -- animated implant GIF
                  <img
                    src={option.image.src}
                    alt={option.image.alt}
                    className="h-full w-full object-contain object-center p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={option.image.src}
                    alt={option.image.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 360px"
                    className={cn(
                      "transition-transform duration-500 group-hover:scale-105",
                      option.image.fit === "contain"
                        ? "object-contain object-center p-2"
                        : "object-cover object-center",
                    )}
                  />
                )}
                <span
                  className={cn(
                    "absolute left-3.5 top-3.5 inline-flex items-center rounded-full border px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-wider shadow-sm backdrop-blur-sm",
                    tone.badge,
                  )}
                >
                  {option.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl font-extrabold tracking-tight text-[#0d1b3e]">
                  {option.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0d9488]">
                  {option.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {option.description}
                </p>

                <ul className="m-0 mt-5 list-none space-y-2.5 p-0">
                  {option.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[0.84rem] font-medium leading-snug text-[#1e293b]"
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          tone.check,
                        )}
                        aria-hidden
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className={cn(
                    "mt-5 rounded-xl border px-3.5 py-2.5 text-xs leading-snug",
                    tone.bestForBg,
                  )}
                >
                  <span className="font-bold uppercase tracking-wider opacity-80">Best for: </span>
                  <span className="font-semibold">{option.bestFor}</span>
                </div>

                <div className="mt-5 pt-1">
                  <ImplantsWhatsAppCta
                    message={`Hi, I'm interested in ${option.title} at iLUMNA Dental. Please share more details.`}
                    className="w-full border border-[#04437f]/15 bg-[#f8fcff] py-3 text-sm text-[#04437f] shadow-none hover:border-[#0d9488]/40 hover:bg-[#ecfdf5] hover:text-[#0f766e]"
                  >
                    {implantsTypes.cta}
                  </ImplantsWhatsAppCta>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
