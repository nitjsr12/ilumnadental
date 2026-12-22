import { notFound } from "next/navigation";
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { InnerPageFooter } from "@/components/layout/inner-page-footer";
import { TreatmentDetailSection } from "@/components/sections/treatment-detail-section";
import { InvisalignTreatmentPage } from "@/components/sections/invisalign/invisalign-treatment-page";
import { BracesTreatmentPage } from "@/components/sections/braces/braces-treatment-page";
import { KidsTreatmentPage } from "@/components/sections/kids/kids-treatment-page";
import { ImplantTreatmentPage } from "@/components/sections/treatment-premium/implant-treatment-page";
import { RootCanalTreatmentPage } from "@/components/sections/treatment-premium/root-canal-treatment-page";
import { CosmeticTreatmentPage } from "@/components/sections/cosmetic/cosmetic-treatment-page";
import { INVISALIGN_TREATMENT_SLUG, invisalignPageMeta } from "@/data/invisalign-page";
import { BRACES_TREATMENT_SLUG, bracesPageMeta } from "@/data/braces-page";
import { KIDS_TREATMENT_SLUG, kidsPageMeta } from "@/data/kids-page";
import {
  COSMETIC_TREATMENT_SLUG,
  cosmeticPageMeta,
} from "@/data/cosmetic-page";
import {
  IMPLANT_TREATMENT_SLUG,
  implantPageMeta,
} from "@/data/implant-treatment-page";
import {
  ROOT_CANAL_TREATMENT_SLUG,
  rootCanalPageMeta,
} from "@/data/root-canal-treatment-page";
import { createPageMetadata } from "@/lib/metadata";
import { getTreatmentBySlug, treatments } from "@/data/treatments";
import { TreatmentLandingBoundary } from "@/components/sections/treatment-premium/treatment-landing-boundary";

type Props = { params: Promise<{ slug: string }> };

/** Dynamic slug — allow blocking while params resolve (Next.js 16 instant nav) */
export const instant = false;

export async function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return {};
  const isInvisalign = slug === INVISALIGN_TREATMENT_SLUG;
  const isBraces = slug === BRACES_TREATMENT_SLUG;
  const isKids = slug === KIDS_TREATMENT_SLUG;
  const isImplant = slug === IMPLANT_TREATMENT_SLUG;
  const isRootCanal = slug === ROOT_CANAL_TREATMENT_SLUG;
  const isCosmetic = slug === COSMETIC_TREATMENT_SLUG;
  return createPageMetadata({
    title: isInvisalign
      ? invisalignPageMeta.title
      : isBraces
        ? bracesPageMeta.title
        : isKids
          ? kidsPageMeta.title
          : isImplant
            ? implantPageMeta.title
            : isRootCanal
              ? rootCanalPageMeta.title
              : isCosmetic
                ? cosmeticPageMeta.title
                : treatment.title,
    description: isInvisalign
      ? invisalignPageMeta.description
      : isBraces
        ? bracesPageMeta.description
        : isKids
          ? kidsPageMeta.description
          : isImplant
            ? implantPageMeta.description
            : isRootCanal
              ? rootCanalPageMeta.description
              : isCosmetic
                ? cosmeticPageMeta.description
                : treatment.shortDescription,
    path: `/treatments/${slug}`,
  });
}

export default async function TreatmentDetailPage({ params }: Props) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const related = treatments.filter((t) => t.slug !== slug).slice(0, 2);
  const isInvisalign = slug === INVISALIGN_TREATMENT_SLUG;
  const isBraces = slug === BRACES_TREATMENT_SLUG;
  const isKids = slug === KIDS_TREATMENT_SLUG;
  const isCosmetic = slug === COSMETIC_TREATMENT_SLUG;
  const isPremiumLanding =
    isInvisalign ||
    isBraces ||
    isKids ||
    isCosmetic ||
    slug === IMPLANT_TREATMENT_SLUG ||
    slug === ROOT_CANAL_TREATMENT_SLUG;

  return (
    <>
      {!isPremiumLanding && (
        <PageHero eyebrow={treatment.category} title={treatment.title} banner="treatment" />
      )}
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments" },
          {
            label: isInvisalign
              ? "Invisalign Clear Aligners"
              : isBraces
                ? "Dental Braces"
                : isKids
                  ? "Kids & Pediatric Dentistry"
                  : treatment.title,
          },
        ]}
      />
      {isInvisalign ? (
        <TreatmentLandingBoundary>
          <InvisalignTreatmentPage />
        </TreatmentLandingBoundary>
      ) : isBraces ? (
        <TreatmentLandingBoundary>
          <BracesTreatmentPage />
        </TreatmentLandingBoundary>
      ) : isKids ? (
        <TreatmentLandingBoundary>
          <KidsTreatmentPage />
        </TreatmentLandingBoundary>
      ) : isCosmetic ? (
        <TreatmentLandingBoundary>
          <CosmeticTreatmentPage />
        </TreatmentLandingBoundary>
      ) : slug === IMPLANT_TREATMENT_SLUG ? (
        <TreatmentLandingBoundary>
          <ImplantTreatmentPage />
        </TreatmentLandingBoundary>
      ) : slug === ROOT_CANAL_TREATMENT_SLUG ? (
        <TreatmentLandingBoundary>
          <RootCanalTreatmentPage />
        </TreatmentLandingBoundary>
      ) : (
        <TreatmentDetailSection treatment={treatment} related={related} />
      )}
      <InnerPageFooter />
    </>
  );
}
