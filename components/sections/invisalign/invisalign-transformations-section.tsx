"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invisalignTransformations } from "@/data/invisalign-page";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { InvisalignMediaSlot } from "@/components/sections/invisalign/invisalign-media-slot";

export function InvisalignTransformationsSection() {
  const { beforeAfter, gallery } = invisalignTransformations;

  return (
    <section id="invisalign-transformations" className="invisalign-transform-section relative">
      <span
        className="invisalign-section-tag pointer-events-none absolute right-0 top-0 hidden text-[4.5rem] font-black leading-none text-[#04437f]/[0.06] lg:block"
        aria-hidden
      >
        04
      </span>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-[1.75rem] border border-[#04437f]/10 bg-[#fffbf7] px-5 py-10 sm:px-8 sm:py-12 lg:rounded-[2.25rem]"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0d9488]">
            {invisalignTransformations.eyebrow}
          </p>
          <h2 className="invisalign-display-title mt-3 text-[clamp(1.5rem,2.8vw,2.15rem)] font-extrabold text-[#0d1b3e]">
            {invisalignTransformations.title}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm text-[#64748b] sm:text-base">
            {invisalignTransformations.description}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <BeforeAfterSlider
            beforeSrc={beforeAfter.before}
            afterSrc={beforeAfter.after}
            beforeAlt={beforeAfter.beforeAlt}
            afterAlt={beforeAfter.afterAlt}
            frameClassName="aspect-[1024/503]"
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {gallery.map((item) =>
            item.src ? (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl border border-[#04437f]/10 bg-white shadow-md"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-3 py-2 text-center text-xs font-semibold text-[#475569]">
                  {item.label}
                </figcaption>
              </motion.figure>
            ) : (
              <InvisalignMediaSlot
                key={item.id}
                id={`invisalign-gallery-${item.id}`}
                label={item.label}
                alt={item.alt}
                aspect="video"
                className="h-full"
              />
            ),
          )}
        </div>
      </motion.div>
    </section>
  );
}