import { TREATMENT_SLUGS } from "@/data/treatment-slugs";

export const ROOT_CANAL_TREATMENT_SLUG = TREATMENT_SLUGS.rootCanal;

const CDN = "https://ilumnadental.in/wp-content/uploads/2026/08";
const imagesAboutOperatory = "/about-home-operatory.jpg";
const patientTrustClinical = "/patient-trust-hero.jpg";

export const rootCanalPageMeta = {
  title: "Painless Root Canal Treatment – Save Your Natural Tooth",
  description:
    "100% painless root canal treatment with advanced instruments at iLUMNA Dental, Jayanagar. Single-sitting care in about 40 minutes.",
} as const;

export const rootCanalPremiumContent = {
  hero: {
    eyebrow: "Endodontics",
    h1: "Painless Root Canal Treatment",
    subheading:
      "Relieve pain and preserve natural teeth with advanced, comfort-focused endodontic care.",
    cta: "Book a consultation",
    media: {
      src: undefined as string | undefined,
      kind: "gif" as const,
      alt: "Painless root canal treatment at iLUMNA",
      label: "Root canal procedure visual (GIF or video slot)",
      poster: `${CDN}/Root-Canal-Tooth-Preservation.png`,
    },
  },
  intro: {
    title: "Comfort-first tooth preservation",
    description:
      "Modern endodontics at iLUMNA focuses on relieving discomfort quickly while keeping your natural tooth whenever possible.",
  },
  usps: [
    {
      id: "technology",
      title: "Advanced instruments & technology",
      detail: "Digital aids and modern endodontic tools for precise, predictable care.",
      tone: "blue" as const,
    },
    {
      id: "painless",
      title: "100% painless root canal treatment",
      detail: "Comfort-focused techniques so treatment feels calm and manageable.",
      tone: "teal" as const,
    },
    {
      id: "single-sitting",
      title: "Single sitting · ~40 minutes",
      detail: "Many root canal treatments completed in one focused visit.",
      tone: "gold" as const,
    },
  ],
  clinicalGallery: {
    title: "Clinical photographs",
    description: "Dedicated space for Dr. Inchara’s root canal procedure images — upload when ready.",
    items: [
      {
        id: "rct-01",
        src: imagesAboutOperatory,
        label: "Modern operatory",
        alt: "Digital diagnostics at iLUMNA",
      },
      {
        id: "rct-02",
        src: `${CDN}/Root-Canal-Tooth-Preservation.png`,
        label: "Tooth preservation",
        alt: "Root canal and tooth preservation",
      },
      {
        id: "rct-03",
        label: "Treatment in progress photo slot",
        alt: "Root canal clinical photo",
      },
      {
        id: "rct-04",
        label: "Patient comfort / outcome slot",
        alt: "After root canal care",
      },
    ],
  },
  reviews: {
    title: "Root canal patient reviews",
    subtitle: "Real Google-style experiences from patients who chose painless care at iLUMNA.",
    testimonialIds: ["abhishek-gowda", "veerendra-palegar", "nayana-k"],
    image: {
      src: patientTrustClinical,
      alt: "Clinical care at iLUMNA Dental",
    },
  },
  finalCta: {
    heading: "Tooth pain? We can help — comfortably.",
    cta: "Book a consultation",
  },
} as const;