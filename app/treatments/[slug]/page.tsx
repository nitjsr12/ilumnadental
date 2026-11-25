import { notFound } from "next/navigation";
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { InnerPageFooter } from "@/components/layout/inner-page-footer";
import { TreatmentDetailSection } from "@/components/sections/treatment-detail-section";
import { InvisalignTreatmentPage } from "@/components/sections/invisalign/invisalign-treatment-page";
import { ImplantTreatmentPage } from "@/components/sections/treatment-premium/implant-treatment-page";
import { RootCanalTreatmentPage } from "@/components/sections/treatment-premium/root-canal-treatment-page";
import {
  INVISALIGN_TREATMENT_SLUG,
  invisalignHero,
  invisalignPageMeta,
} from "@/data/invisalign-page";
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
  const isImplant = slug === IMPLANT_TREATMENT_SLUG;
  const isRootCanal = slug === ROOT_CANAL_TREATMENT_SLUG;
  return createPageMetadata({
    title: isInvisalign
      ? invisalignPageMeta.title
      : isImplant
        ? implantPageMeta.title
        : isRootCanal
          ? rootCanalPageMeta.title
          : treatment.title,
    description: isInvisalign
      ? invisalignPageMeta.description
      : isImplant
        ? implantPageMeta.description
        : isRootCanal
          ? rootCanalPageMeta.description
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
  const isPremiumLanding =
    isInvisalign || slug === IMPLANT_TREATMENT_SLUG || slug === ROOT_CANAL_TREATMENT_SLUG;

  return (
    <>
      {!isPremiumLanding && (
        <PageHero eyebrow={treatment.category} title={treatment.title} banner="treatment" />
      )}
      <PageBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments" },
          { label: isInvisalign ? "Invisalign Clear Aligners" : treatment.title },
        ]}
      />
      {isInvisalign ? (
        <InvisalignTreatmentPage />
      ) : slug === IMPLANT_TREATMENT_SLUG ? (
        <ImplantTreatmentPage />
      ) : slug === ROOT_CANAL_TREATMENT_SLUG ? (
        <RootCanalTreatmentPage />
      ) : (
        <TreatmentDetailSection treatment={treatment} related={related} />
      )}
      <InnerPageFooter />
    </>
  );
}
