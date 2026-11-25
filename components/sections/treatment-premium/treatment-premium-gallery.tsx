"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Camera } from "lucide-react";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { InvisalignMediaSlot } from "@/components/sections/invisalign/invisalign-media-slot";
import { TreatmentPremiumSectionFrame } from "@/components/sections/treatment-premium/treatment-premium-section-frame";
import { TreatmentPremiumParallaxTitle } from "@/components/sections/treatment-premium/treatment-premium-parallax-title";

type GalleryItem = {
  id: string;
  src?: string;
  label: string;
  alt: string;
};

type Props = {
  title: string;
  description: string;
  items: readonly GalleryItem[];
  sectionTag?: string;
};

export function TreatmentPremiumGallery({ title, description, items, sectionTag = "03" }: Props) {
  return (
    <section className="treatment-premium-gallery relative" aria-labelledby="treatment-gallery-heading">
      <TreatmentPremiumSectionFrame sectionTag={sectionTag} tone="cream" className="treatment-premium-gallery-panel">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#04437f]/12 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1781be]">
            <Camera className="h-3.5 w-3.5" aria-hidden />
            In-clinic
          </span>
          <TreatmentPremiumParallaxTitle
            id="treatment-gallery-heading"
            align="center"
            className="text-xl font-extrabold text-[#0d1b3e] sm:text-2xl"
          >
            {title}
          </TreatmentPremiumParallaxTitle>
          <p className="mt-3 text-sm text-[#64748b] sm:text-base">{description}</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item) => (
            <motion.div key={item.id} variants={fadeUp} className="treatment-premium-gallery-card">
              {item.src ? (
                <figure className="group overflow-hidden rounded-2xl border border-[#04437f]/10 bg-white shadow-md">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width:1024px) 50vw, 20vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <figcaption className="px-3 py-2.5 text-center text-xs font-semibold text-[#475569]">
                    {item.label}
                  </figcaption>
                </figure>
              ) : (
                <InvisalignMediaSlot
                  id={`clinical-${item.id}`}
                  label={item.label}
                  alt={item.alt}
                  aspect="portrait"
                  kind="image"
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </TreatmentPremiumSectionFrame>
    </section>
  );
}