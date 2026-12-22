import { Suspense, type ReactNode } from "react";
import { TreatmentLandingSkeleton } from "@/components/sections/treatment-premium/treatment-landing-skeleton";

export function TreatmentLandingBoundary({ children }: { children: ReactNode }) {
  return <Suspense fallback={<TreatmentLandingSkeleton />}>{children}</Suspense>;
}