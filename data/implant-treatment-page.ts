import { TREATMENT_SLUGS } from "@/data/treatment-slugs";

export const IMPLANT_TREATMENT_SLUG = TREATMENT_SLUGS.implants;

const CDN = "https://ilumnadental.in/wp-content/uploads/2026/08";

export const implantPageMeta = {
  title: "Dental Implants – Restore Your Smile with Precision",
  description:
    "Natural-looking dental implants and personalised restoration at iLUMNA Dental, Jayanagar. Advanced implant dentistry with clinical precision.",
} as const;

export const implantPremiumContent = {
  hero: {
    eyebrow: "Implant Dentistry",
    h1: "Dental Implants",
    subheading:
      "Replace missing teeth with precise, natural-looking implants and personalised restoration.",
    cta: "Book a consultation",
    media: {
      /** Add: /public/treatments/implant-procedure.gif */
      src: undefined as string | undefined,
      kind: "gif" as const,
      alt: "Dental implant placement procedure animation",
      label: "Implant procedure loop (GIF or video)",
      poster: `${CDN}/Advanced-Implant-Dentistry.jpeg`,
    },
  },
  intro: {
    title: "Advanced implant care",
    description:
      "From planning to restoration, implant treatment at iLUMNA is designed for function, aesthetics, and long-term confidence.",
  },
  benefits: [
    "Digital planning and precision placement",
    "Natural-looking crowns and bridges",
    "Personalised treatment for your smile goals",
  ],
  clinicalGallery: {
    title: "Clinical photographs",
    description: "Space for Dr. Inchara’s in-clinic implant procedure images — add files when ready.",
    items: [
      {
        id: "implant-01",
        label: "Implant consultation photo slot",
        alt: "Doctor–patient implant consultation",
      },
      {
        id: "implant-02",
        src: `${CDN}/Advanced-Implant-Dentistry.jpeg`,
        label: "Advanced implant dentistry",
        alt: "Implant treatment at iLUMNA Dental",
      },
      {
        id: "implant-03",
        label: "Placement / restoration photo slot",
        alt: "Clinical implant procedure",
      },
      {
        id: "implant-04",
        label: "Smile outcome photo slot",
        alt: "Implant smile result",
      },
    ],
  },
  reviews: {
    title: "Patient experiences",
    subtitle: "Feedback from patients who trust iLUMNA for restorative care.",
    testimonialIds: ["tharini-valavan", "athmakuru-rohith", "abhishek-gowda"],
    image: {
      src: "https://ilumnadental.in/wp-content/uploads/2026/10/DSC03437-scaled.jpg",
      alt: "Consultation at iLUMNA Advanced Dental Centre",
    },
  },
  finalCta: {
    heading: "Ready to explore dental implants?",
    cta: "Book a consultation",
  },
} as const;