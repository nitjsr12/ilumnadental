"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { kidsProcess } from "@/data/kids-page";
import { cn } from "@/lib/utils";

type PlaceholderId = (typeof kidsProcess.showcase.placeholders)[number]["id"];

export function KidsJourneyShowcase() {
  const reduceMotion = useReducedMotion();
  const { showcase } = kidsProcess;
  const [activeSlot, setActiveSlot] = useState<PlaceholderId>(
    showcase.placeholders[0]?.id ?? "consult-slot",
  );
  const activePlaceholder =
    showcase.placeholders.find((item) => item.id === activeSlot) ?? showcase.placeholders[0];
  const featured = activePlaceholder ?? showcase.featured;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.12, duration: 0.55 }}
      className="invisalign-journey-showcase relative z-[1] mt-8 lg:mt-10"
    >
      <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <div className="invisalign-journey-compare overflow-hidden rounded-[1.35rem] border border-[#04437f]/10 bg-white p-2 shadow-[0_28px_56px_-32px_rgba(4,67,127,0.35)] sm:p-2.5">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.1rem] bg-[#eef8f5] sm:aspect-[16/10]">
              <motion.div
                key={featured.src}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
              >
                <Image
                  src={featured.src}
                  alt={featured.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 640px"
                  className="object-contain object-center p-3"
                />
              </motion.div>
            </div>
          </div>
          <p className="mt-2.5 text-center text-xs font-medium text-[#64748b] sm:text-sm">
            {showcase.caption}
          </p>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <p className="invisalign-section-eyebrow w-fit">{showcase.eyebrow}</p>
          <h3 className="mt-3 text-xl font-extrabold text-[#0d1b3e] sm:text-[1.35rem]">
            {showcase.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">{showcase.hint}</p>

          <div className="mt-4 grid flex-1 grid-cols-3 gap-2">
            {showcase.placeholders.map((item) => {
              const selected = item.id === activePlaceholder?.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSlot(item.id)}
                  className={cn(
                    "invisalign-journey-slot group relative overflow-hidden rounded-xl border text-left",
                    selected
                      ? "border-[#0d9488] ring-2 ring-[#0d9488]/25"
                      : "border-[#04437f]/10",
                  )}
                  aria-pressed={selected}
                  aria-label={`Show ${item.label}`}
                >
                  <span className="relative block min-h-[7.25rem]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#021a33]/75 to-transparent px-1.5 py-1.5 text-center text-[0.6rem] font-bold leading-tight text-white">
                      {item.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {activePlaceholder ? (
            <motion.div
              key={activePlaceholder.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 overflow-hidden rounded-xl border border-[#0d9488]/20 bg-[#ecfdf5]/70"
            >
              <div className="relative h-24 bg-white">
                <Image
                  src={activePlaceholder.src}
                  alt={activePlaceholder.alt}
                  fill
                  sizes="420px"
                  className="object-contain object-center p-1"
                />
              </div>
              <div className="px-3 py-2.5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#0d9488]">
                  Selected photo
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0d1b3e]">{activePlaceholder.label}</p>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
