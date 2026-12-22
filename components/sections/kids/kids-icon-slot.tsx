import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Baby,
  Bandage,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  HeartHandshake,
  Moon,
  ScanLine,
  ShieldPlus,
  Shapes,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  friendly: Smile,
  gentle: HeartHandshake,
  assessment: ClipboardList,
  development: Activity,
  checkup: Stethoscope,
  cavity: Sparkles,
  "root-canal": Syringe,
  fluoride: ShieldPlus,
  injury: Bandage,
  ortho: ScanLine,
  "step-01-consult": Smile,
  "step-02-assess": ClipboardList,
  "step-03-educate": BookOpen,
  "step-04-treat": HeartHandshake,
  "step-05-follow": CalendarCheck,
  "first-tooth": Baby,
  toothache: Activity,
  cavities: Sparkles,
  breathing: Moon,
  crowded: ScanLine,
  injuries: Bandage,
};

const VARIANT_STYLES = {
  teal: "border-transparent bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#2dd4bf] text-white shadow-[0_12px_22px_-12px_rgba(13,148,136,0.85)]",
  sky: "border-transparent bg-gradient-to-br from-[#04437f] via-[#1781be] to-[#38bdf8] text-white shadow-[0_12px_22px_-12px_rgba(23,129,190,0.85)]",
  gold: "border-transparent bg-gradient-to-br from-[#b45309] via-[#d97706] to-[#f5d76e] text-white shadow-[0_12px_22px_-12px_rgba(217,119,6,0.8)]",
  violet: "border-transparent bg-gradient-to-br from-[#6d28d9] via-[#7c3aed] to-[#c4b5fd] text-white shadow-[0_12px_22px_-12px_rgba(124,58,237,0.8)]",
} as const;

export type KidsIconVariant = keyof typeof VARIANT_STYLES;

export function KidsIconSlot({
  className,
  id,
  tone = "light",
  variant,
  style,
}: {
  className?: string;
  id?: string;
  tone?: "light" | "dark";
  variant?: KidsIconVariant;
  style?: CSSProperties;
}) {
  const isDark = tone === "dark";
  const Icon = (id && ICON_MAP[id]) || Shapes;

  return (
    <div
      data-icon-slot={id}
      className={cn(
        "invisalign-icon-slot relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border shadow-sm transition-transform duration-300 group-hover:scale-105",
        variant
          ? VARIANT_STYLES[variant]
          : isDark
            ? "border-white/30 bg-white/10 text-[#7ee8c6]"
            : "border-[#0d9488]/25 bg-gradient-to-br from-white to-[#ecfdf5] text-[#0d9488]",
        className,
      )}
      style={style}
      aria-hidden
    >
      {variant ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-1 top-1 h-1/2 rounded-full bg-white/25 blur-[1px]"
        />
      ) : null}
      <Icon className={cn("relative h-5 w-5", variant && "drop-shadow-sm")} strokeWidth={2.35} />
    </div>
  );
}
