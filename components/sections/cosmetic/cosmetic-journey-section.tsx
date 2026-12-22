"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, MoveHorizontal, Sparkles } from "lucide-react";
import { cosmeticProcess } from "@/data/cosmetic-page";
import { PremiumSectionHeader } from "@/components/ui/premium-section-header";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { CosmeticIconSlot } from "@/components/sections/cosmetic/cosmetic-icon-slot";
import { fadeUp, staggerContainer } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

const JOURNEY_THEME = [
  { border: "#14b8a6", badge: "linear-gradient(135deg, #0d9488, #2dd4bf)" },
  { border: "#38bdf8", badge: "linear-gradient(135deg, #0284c7, #38bdf8)" },
  { border: "#3b82f6", badge: "linear-gradient(135deg, #2563eb, #60a5fa)" },
  { border: "#6366f1", badge: "linear-gradient(135deg, #4f46e5, #818cf8)" },
  { border: "#a855f7", badge: "linear-gradient(135deg, #7c3aed, #c084fc)" },
] as const;

const CARD_TILT = [-2.5, 2, -2, 2, -2.5] as const;
const CARD_LIFT = [0, 12, 0, 12, 0] as const;

const VIEWS = [
  { id: "before", label: "Before", position: 100 },
  { id: "compare", label: "Compare", position: 50 },
  { id: "after", label: "After", position: 0 },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

function viewFromPosition(position: number): ViewId {
  if (position >= 86) return "before";
  if (position <= 14) return "after";
  return "compare";
}

export function CosmeticJourneySection() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const activeView = useMemo(() => viewFromPosition(sliderPosition), [sliderPosition]);

  const { showcase, steps } = cosmeticProcess;
  const activeStep = steps[activeIndex] ?? steps[0];
  const activeTheme = JOURNEY_THEME[activeIndex] ?? JOURNEY_THEME[0];

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 0.75", "end 0.35"],
  });
  const glowX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const stageScale = useTransform(scrollYProgress, [0, 0.45], [0.98, 1]);

  const go = (direction: -1 | 1) => {
    setActiveIndex((prev) => (prev + direction + steps.length) % steps.length);
  };

  return (
    <div ref={stageRef} className="invisalign-journey-stage relative">
      <span
        className="invisalign-section-tag pointer-events-none absolute right-4 top-4 hidden text-[4.5rem] font-black leading-none text-[#04437f]/[0.06] sm:right-8 sm:top-6 lg:block"
        aria-hidden
      >
        04
      </span>

      <div aria-hidden className="invisalign-journey-stage-mesh pointer-events-none absolute inset-0 rounded-[inherit]" />
      <motion.div
        aria-hidden
        className="invisalign-journey-stage-glow pointer-events-none absolute inset-y-8 left-[8%] w-1/3 rounded-full blur-3xl"
        style={reduceMotion ? undefined : { x: glowX }}
      />

      <motion.div
        style={reduceMotion ? undefined : { scale: stageScale }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="invisalign-journey-stage__inner relative overflow-hidden rounded-[1.75rem] border border-[#04437f]/10 bg-gradient-to-b from-[#f8fcff] via-white to-[#f0fdfa] px-5 py-10 shadow-[0_32px_72px_-40px_rgba(4,67,127,0.22)] sm:px-8 sm:py-12 lg:rounded-[2.25rem] lg:px-10 lg:py-14 xl:px-12"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="relative z-[1] mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0d9488]/25 bg-[#ecfdf5]/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0d5c4a]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#0d9488]" aria-hidden />
            {cosmeticProcess.sectionLabel}
          </motion.p>
          <PremiumSectionHeader
            align="center"
            title={cosmeticProcess.h2}
            titleClassName="invisalign-display-title !text-[clamp(1.5rem,2.8vw,2.35rem)]"
            description={cosmeticProcess.subheading}
            className="!mx-0"
            descriptionClassName="!text-[#475569]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="relative z-[1] mt-8 lg:mt-10"
        >
          <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-7">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[1.35rem] border border-[#04437f]/10 bg-white p-2 shadow-[0_28px_56px_-32px_rgba(4,67,127,0.35)] sm:p-2.5">
                <BeforeAfterSlider
                  beforeSrc={showcase.beforeAfter.before}
                  afterSrc={showcase.beforeAfter.after}
                  beforeAlt={showcase.beforeAfter.beforeAlt}
                  afterAlt={showcase.beforeAfter.afterAlt}
                  frameClassName="aspect-[16/10]"
                  position={sliderPosition}
                  onPositionChange={setSliderPosition}
                />
              </div>
              <p className="mt-2.5 flex items-center justify-center gap-2 text-center text-xs font-medium text-[#64748b] sm:text-sm">
                <MoveHorizontal className="h-4 w-4 text-[#0d9488]" aria-hidden />
                {showcase.caption}
              </p>
            </div>

            <div className="flex flex-col lg:col-span-5">
              <p className="invisalign-section-eyebrow w-fit">{showcase.eyebrow}</p>
              <h3 className="mt-3 text-xl font-extrabold text-[#0d1b3e] sm:text-[1.4rem]">
                {showcase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{showcase.hint}</p>

              <div
                className="mt-5 grid grid-cols-3 gap-2"
                role="tablist"
                aria-label="Before and after views"
              >
                {VIEWS.map((view) => {
                  const selected = activeView === view.id;
                  return (
                    <motion.button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSliderPosition(view.position)}
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      className={cn(
                        "invisalign-journey-view rounded-xl border px-2 py-2.5 text-xs font-extrabold sm:text-sm",
                        selected
                          ? "invisalign-journey-view--active"
                          : "border-[#04437f]/10 bg-white text-[#0d1b3e]",
                      )}
                    >
                      {view.label}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#0d9488]/20 bg-[#f0fdfa] p-4">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#0d9488]">
                  Current step preview
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#04437f]/10 bg-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStep.step}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeStep.preview.src}
                          alt={activeStep.preview.alt}
                          fill
                          sizes="80px"
                          className={cn(
                            "object-cover",
                            activeStep.preview.src.includes("dr-inchara") ? "object-top" : "object-center",
                          )}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold text-[#0d1b3e]">
                      {activeStep.step}. {activeStep.heading}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                      {activeStep.preview.label}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className="invisalign-journey-nav !h-8 !w-8"
                      aria-label="Previous step"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className="invisalign-journey-nav !h-8 !w-8"
                      aria-label="Next step"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-[1] mt-10 w-full">
          <div className="relative hidden lg:block">
            <div
              className="invisalign-journey-flow-rail pointer-events-none absolute left-[3%] right-[3%] top-[6.2rem] h-1 rounded-full"
              aria-hidden
            />
            <ol
              className="invisalign-journey-flow m-0 grid list-none grid-cols-5 gap-4 p-0 pb-2 pt-6"
              aria-label="Cosmetic and laser treatment steps"
            >
              {steps.map((step, i) => {
                const theme = JOURNEY_THEME[i] ?? JOURNEY_THEME[0];
                const lift = CARD_LIFT[i] ?? 0;
                const tilt = CARD_TILT[i] ?? 0;
                const selected = i === activeIndex;

                return (
                  <li key={step.step} className="relative flex min-w-0 items-end justify-center">
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, y: 28 + lift, rotate: reduceMotion ? 0 : tilt - 4 }}
                      whileInView={{ opacity: 1, y: lift, rotate: tilt }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ type: "spring", stiffness: 280, damping: 22, delay: i * 0.08 }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: lift - 8, rotate: tilt + (tilt > 0 ? 0.6 : -0.6) }
                      }
                      onMouseEnter={() => setActiveIndex(i)}
                      onFocus={() => setActiveIndex(i)}
                      onClick={() => setActiveIndex(i)}
                      aria-pressed={selected}
                      className={cn(
                        "invisalign-journey-card group relative flex min-h-[13.5rem] w-full flex-col items-center rounded-2xl border-2 bg-white px-3.5 pb-5 pt-9 text-center shadow-[0_18px_40px_-22px_rgba(15,23,42,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-[#0d9488]",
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

                      <CosmeticIconSlot
                        id={step.iconSlotId}
                        className="!h-12 !w-12 !rounded-xl"
                        style={{ borderColor: `${theme.border}55` }}
                      />

                      <h3 className="mt-4 text-xs font-extrabold uppercase leading-snug tracking-wide text-[#1e293b]">
                        {step.heading}
                      </h3>
                      <p className="mt-2 text-[0.72rem] leading-relaxed text-[#64748b]">
                        {step.description}
                      </p>
                      <p
                        className="mt-auto pt-3 text-[0.6rem] font-semibold uppercase tracking-wider"
                        style={{ color: selected ? activeTheme.border : "#0d9488" }}
                      >
                        {selected ? "Now previewing" : "Select to preview"}
                      </p>
                    </motion.button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="invisalign-journey-flow-scroll mt-2 overflow-x-auto pb-3 pt-2 lg:hidden">
            <p className="mb-3 text-center text-[0.65rem] font-bold uppercase tracking-widest text-[#64748b]">
              Swipe your smile makeover journey →
            </p>
            <ol className="m-0 flex w-max min-w-full list-none gap-4 px-1">
              {steps.map((step, i) => {
                const theme = JOURNEY_THEME[i] ?? JOURNEY_THEME[0];
                const selected = i === activeIndex;
                return (
                  <li key={step.step} className="w-[11.5rem] shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className={cn(
                        "flex h-full w-full flex-col items-center rounded-2xl border-2 bg-white px-3 pb-5 pt-8 text-center shadow-sm",
                        selected && "ring-2 ring-[#0d9488]/30",
                      )}
                      style={{ borderColor: theme.border }}
                    >
                      <span
                        className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white"
                        style={{ background: theme.badge }}
                      >
                        {step.step}
                      </span>
                      <h3 className="text-[0.72rem] font-extrabold uppercase leading-snug text-[#1e293b]">
                        {step.heading}
                      </h3>
                      <p className="mt-1.5 text-[0.68rem] leading-relaxed text-[#64748b]">
                        {step.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
