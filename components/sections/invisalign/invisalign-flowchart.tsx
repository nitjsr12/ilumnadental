"use client";

import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { invisalignProcess } from "@/data/invisalign-page";
import { InvisalignIconSlot } from "@/components/sections/invisalign/invisalign-icon-slot";
import { InvisalignMediaSlot } from "@/components/sections/invisalign/invisalign-media-slot";
import { cn } from "@/lib/utils";

const JOURNEY_THEME = [
  { border: "#14b8a6", badge: "linear-gradient(135deg, #0d9488, #2dd4bf)" },
  { border: "#38bdf8", badge: "linear-gradient(135deg, #0284c7, #38bdf8)" },
  { border: "#3b82f6", badge: "linear-gradient(135deg, #2563eb, #60a5fa)" },
  { border: "#6366f1", badge: "linear-gradient(135deg, #4f46e5, #818cf8)" },
  { border: "#a855f7", badge: "linear-gradient(135deg, #7c3aed, #c084fc)" },
  { border: "#d946ef", badge: "linear-gradient(135deg, #c026d3, #e879f9)" },
] as const;

const CARD_TILT = [-3.5, 3, -2.5, 2, -3, 3.5] as const;
const CARD_LIFT = [0, 14, 0, 14, 0, 14] as const;

function JourneyArrow({ color, delay }: { color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.2 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="invisalign-journey-arrow hidden shrink-0 lg:flex"
      aria-hidden
    >
      <span
        className="invisalign-journey-arrow-dot invisalign-journey-arrow-dot--pulse"
        style={{ borderColor: color, color }}
      />
      <svg className="invisalign-journey-arrow-svg" viewBox="0 0 48 24" fill="none">
        <path
          d="M4 12h34M34 12l-8-7M34 12l-8 7"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

function JourneyStepCard({
  step,
  index,
  reduceMotion,
  lift,
  selected,
  onSelect,
}: {
  step: (typeof invisalignProcess.steps)[number];
  index: number;
  reduceMotion: boolean | null;
  lift: number;
  selected: boolean;
  onSelect: (index: number) => void;
}) {
  const theme = JOURNEY_THEME[index] ?? JOURNEY_THEME[0];
  const tilt = CARD_TILT[index] ?? 0;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 32 + lift, rotate: reduceMotion ? 0 : tilt - 8 }}
      whileInView={{ opacity: 1, y: lift, rotate: tilt }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 280, damping: 22, delay: index * 0.09 }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: lift - 8,
              rotate: tilt + (tilt > 0 ? 0.8 : -0.8),
              boxShadow: "0 32px 56px -20px rgba(15, 23, 42, 0.35)",
            }
      }
      onMouseEnter={() => onSelect(index)}
      onFocus={() => onSelect(index)}
      onClick={() => onSelect(index)}
      aria-pressed={selected}
      className={cn(
        "invisalign-journey-card group relative flex min-h-[13rem] w-full flex-col items-center rounded-2xl border-2 bg-white px-3.5 pb-6 pt-9 text-center shadow-[0_18px_40px_-22px_rgba(15,23,42,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-[#0d9488]",
        selected && "invisalign-journey-card--active",
      )}
      style={{ borderColor: theme.border }}
    >
      <span
        className="invisalign-journey-badge absolute -left-2 -top-2 flex h-11 w-11 items-center justify-center rounded-full text-xs font-black text-white shadow-lg"
        style={{ background: theme.badge }}
      >
        {step.step}
      </span>

      <InvisalignIconSlot
        id={step.iconSlotId}
        className="!h-12 !w-12 !rounded-xl"
        style={{ borderColor: `${theme.border}55` }}
      />

      <h3 className="mt-4 text-[0.68rem] font-extrabold uppercase leading-snug tracking-wide text-[#1e293b] xl:text-xs">
        {step.heading}
      </h3>
      <p className="mt-2 text-[0.65rem] leading-relaxed text-[#64748b] xl:text-[0.7rem]">
        {step.description}
      </p>
      <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-wider text-[#0d9488]">
        {selected ? "Now previewing" : "Select to preview"}
      </p>
    </motion.button>
  );
}

function JourneyPreviewPanel({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const steps = invisalignProcess.steps;
  const step = steps[activeIndex] ?? steps[0];
  const preview = step.hoverPreview;
  const theme = JOURNEY_THEME[activeIndex] ?? JOURNEY_THEME[0];

  const go = (direction: -1 | 1) => {
    const next = (activeIndex + direction + steps.length) % steps.length;
    onSelect(next);
  };

  return (
    <div
      className="invisalign-journey-preview-shell mb-6 overflow-hidden rounded-[1.35rem] border border-[#04437f]/10 bg-white shadow-[0_24px_52px_-32px_rgba(4,67,127,0.28)]"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
    >
      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-[13.5rem] bg-[#eef8f5] lg:col-span-7 lg:min-h-[16.5rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.step}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              {preview.src ? (
                <Image
                  src={preview.src}
                  alt={preview.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 640px"
                  className="object-cover"
                />
              ) : (
                <InvisalignMediaSlot
                  id={`journey-preview-${step.step}`}
                  label={preview.label}
                  alt={preview.alt}
                  aspect="video"
                  className="h-full rounded-none border-0"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col justify-between gap-4 p-5 lg:col-span-5 lg:p-6">
          <div>
            <p
              className="inline-flex rounded-full px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-[0.16em] text-white"
              style={{ background: theme.badge }}
            >
              Step {step.step}
            </p>
            <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#0d1b3e]">{step.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.description}</p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                className="invisalign-journey-nav"
                aria-label="Previous journey step"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
              </button>
              <div className="flex flex-1 flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label="Journey steps">
                {steps.map((item, index) => (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Show step ${item.step}: ${item.heading}`}
                    onClick={() => onSelect(index)}
                    className={cn(
                      "invisalign-journey-dot",
                      index === activeIndex && "invisalign-journey-dot--active",
                    )}
                  >
                    {item.step}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                className="invisalign-journey-nav"
                aria-label="Next journey step"
              >
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <p className="mt-3 text-center text-[0.7rem] font-medium text-[#64748b]">
              Hover, tap, or use the arrows to preview each step.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InvisalignJourneyFlow() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = invisalignProcess.steps;

  return (
    <div className="invisalign-journey-flow-wrap relative w-full px-0 lg:px-2">
      <JourneyPreviewPanel activeIndex={activeIndex} onSelect={setActiveIndex} />

      <div className="relative hidden lg:block">
        <div
          className="invisalign-journey-flow-rail pointer-events-none absolute left-[3%] right-[3%] top-[6.4rem] h-1 rounded-full"
          aria-hidden
        />
        <ol
          className="invisalign-journey-flow m-0 flex list-none items-end gap-0 p-0 pb-2 pt-6"
          aria-label="Invisalign treatment steps"
        >
          {steps.map((step, i) => {
            const theme = JOURNEY_THEME[i] ?? JOURNEY_THEME[0];
            const lift = CARD_LIFT[i] ?? 0;
            return (
              <li key={step.step} className={cn("relative flex min-w-0 flex-1 items-end justify-center")}>
                {i > 0 ? <JourneyArrow color={theme.border} delay={0.15 + i * 0.08} /> : null}
                <div className="w-full max-w-[11.5rem] px-0.5 xl:max-w-none xl:px-1">
                  <JourneyStepCard
                    step={step}
                    index={i}
                    reduceMotion={reduceMotion}
                    lift={lift}
                    selected={i === activeIndex}
                    onSelect={setActiveIndex}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="invisalign-journey-flow-scroll mt-2 overflow-x-auto pb-3 pt-2 lg:hidden">
        <p className="mb-3 text-center text-[0.65rem] font-bold uppercase tracking-widest text-[#64748b]">
          Swipe your smile journey →
        </p>
        <ol className="m-0 flex w-max min-w-full list-none gap-4 px-1">
          {steps.map((step, i) => (
            <li key={step.step} className="w-[10.5rem] shrink-0">
              <JourneyStepCard
                step={step}
                index={i}
                reduceMotion={reduceMotion}
                lift={0}
                selected={i === activeIndex}
                onSelect={setActiveIndex}
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
