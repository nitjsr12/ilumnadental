"use client";

import type { ReactNode } from "react";
import { AnimatedSectionTitle } from "@/components/ui/animated-section-title";

type Props = {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
  id?: string;
  align?: "left" | "center";
};

/** @deprecated Use AnimatedSectionTitle — kept for premium treatment imports */
export function TreatmentPremiumParallaxTitle(props: Props) {
  return (
    <AnimatedSectionTitle
      {...props}
      className={props.className ?? "treatment-premium-display-title"}
    />
  );
}