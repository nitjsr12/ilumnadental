import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Braces,
  Eye,
  LineChart,
  MessageCircle,
  Scan,
  ScanLine,
  Shapes,
  Smile,
  Sparkles,
  Utensils,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  invisible: Eye,
  removable: Utensils,
  custom: Sparkles,
  digital: ScanLine,
  "step-01-consult": MessageCircle,
  "step-02-scan": Scan,
  "step-03-plan": LineChart,
  "step-04-aligners": BadgeCheck,
  "step-05-progress": ScanLine,
  "step-06-smile": Smile,
  "compare-braces": Braces,
  "compare-aligners": Smile,
};

const VARIANT_STYLES = {
  teal: "border-transparent bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#2dd4bf] text-white shadow-[0_12px_22px_-12px_rgba(13,148,136,0.85)]",
  sky: "border-transparent bg-gradient-to-br from-[#04437f] via-[#1781be] to-[#38bdf8] text-white shadow-[0_12px_22px_-12px_rgba(23,129,190,0.85)]",
  gold: "border-transparent bg-gradient-to-br from-[#b45309] via-[#d97706] to-[#f5d76e] text-white shadow-[0_12px_22px_-12px_rgba(217,119,6,0.8)]",
  violet: "border-transparent bg-gradient-to-br from-[#6d28d9] via-[#7c3aed] to-[#c4b5fd] text-white shadow-[0_12px_22px_-12px_rgba(124,58,237,0.8)]",
} as const;

export type InvisalignIconVariant = keyof typeof VARIANT_STYLES;

export function InvisalignIconSlot({
  className,
  id,
  tone = "light",
  variant,
  style,
}: {
  className?: string;
  id?: string;
  tone?: "light" | "dark";
  variant?: InvisalignIconVariant;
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
