"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, MessageSquareQuote, Star } from "lucide-react";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/lib/site-config";
import { TreatmentPremiumSectionFrame } from "@/components/sections/treatment-premium/treatment-premium-section-frame";
import { TreatmentPremiumParallaxTitle } from "@/components/sections/treatment-premium/treatment-premium-parallax-title";

type Props = {
  title: string;
  subtitle: string;
  testimonialIds: readonly string[];
  image: { src: string; alt: string };
  sectionTag?: string;
};

export function TreatmentPremiumReviews({
  title,
  subtitle,
  testimonialIds,
  image,
  sectionTag = "04",
}: Props) {
  const visualRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: visualProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(visualProgress, [0, 1], reduceMotion ? [0, 0] : [-20, 28]);
  const visualScale = useTransform(visualProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [1.08, 1, 1.04]);

  const items = testimonialIds
    .map((id) => testimonials.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <section className="relative" aria-labelledby="treatment-reviews-heading">
      <TreatmentPremiumSectionFrame
        sectionTag={sectionTag}
        tone="white"
        innerClassName="!p-0 sm:!p-0"
        className="overflow-hidden"
      >
        <div className="grid lg:grid-cols-12">
          <motion.div
            ref={visualRef}
            style={{ y: visualY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="treatment-premium-reviews-visual relative min-h-[14rem] overflow-hidden will-change-transform lg:col-span-5 lg:min-h-[24rem]"
          >
            <motion.div style={{ scale: visualScale }} className="absolute inset-0 will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#021a33]/65 via-[#021a33]/10 to-transparent" />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/95 px-3 py-2 text-xs font-bold shadow-lg"
            >
              <span className="text-[#4285F4]">Google</span>
              <Star className="h-3.5 w-3.5 fill-[#f5d76e] text-[#f5d76e]" aria-hidden />
              <span className="text-[#0d1b3e]">{siteConfig.doctor.googleRating}</span>
            </motion.div>
          </motion.div>

          <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#1781be]">
                <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden />
                Reviews
              </span>
              <TreatmentPremiumParallaxTitle
                id="treatment-reviews-heading"
                className="text-xl font-extrabold text-[#0d1b3e] sm:text-2xl"
              >
                {title}
              </TreatmentPremiumParallaxTitle>
              <p className="mt-2 text-sm text-[#64748b] sm:text-base">{subtitle}</p>
            </motion.div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-6 space-y-4"
            >
              {items.map((t) => (
                <motion.li
                  key={t.id}
                  variants={fadeUp}
                  className="treatment-premium-review-card rounded-2xl border border-[#04437f]/10 p-4 sm:p-5"
                >
                  <div className="flex gap-1" aria-hidden>
                    {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-[#f5d76e] text-[#f5d76e]" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-[0.9375rem]">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-3 text-sm font-bold text-[#0d1b3e]">
                    {t.author}
                    {t.treatment ? <span className="font-medium text-[#64748b]"> · {t.treatment}</span> : null}
                  </p>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              <Link
                href={siteConfig.contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1781be] transition-colors hover:text-[#04437f]"
              >
                View more on Google
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>
          </div>
        </div>
      </TreatmentPremiumSectionFrame>
    </section>
  );
}