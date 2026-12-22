/** Slug preserved for existing routes / nav links */
import { TREATMENT_SLUGS } from "@/data/treatment-slugs";

export const INVISALIGN_TREATMENT_SLUG = TREATMENT_SLUGS.invisalign;

const CONSULTATION_PHOTO =
  "https://ilumnadental.in/wp-content/uploads/2026/10/DSC03437-scaled.jpg";

export const invisalignPageMeta = {
  title: "Beautiful Smile. Confident You.",
  description:
    "Straighten your smile with Invisalign clear aligners at iLUMNA Dental, Jayanagar. Book a free consultation on WhatsApp.",
} as const;

export type InvisalignHighlight = {
  id: string;
  label: string;
  description: string;
  detail: string;
  media: {
    src?: string;
    alt: string;
    label: string;
    kind: "image" | "gif";
    fit?: "cover" | "contain";
  };
};

/** Section 1 – Hero */
export const invisalignHero = {
  eyebrow: "Invisalign Clear Aligners",
  h1: "Beautiful Smile. Confident You.",
  subheading: "Straighten your smile with Invisalign clear aligners.",
  cta: "Book a FREE Consultation",
} as const;

/** Section 2 – Description */
export const invisalignDescription = {
  title: "Beautiful Smile, Confident You",
  subheading: "Clear aligner care with digital planning at iLUMNA Dental, Jayanagar.",
  highlights: [
    {
      id: "invisible",
      label: "Invisible appearance",
      description: "Clear trays that blend with your smile.",
      detail:
        "Invisalign aligners are designed to look discreet in everyday photos, meetings, and conversations.",
      media: {
        src: "/invisalign/benefit-invisible.jpg",
        alt: "Smile before and after clear aligner treatment",
        label: "Before and after smile photo",
        kind: "image",
        fit: "contain",
      },
    },
    {
      id: "removable",
      label: "Removable. Flexible. Convenient.",
      description: "Take them out to eat and clean.",
      detail:
        "Remove your aligners for meals and brushing, then wear them again as planned.",
      media: {
        src: "/invisalign/benefit-removable.jpg",
        alt: "Cleaning removable clear aligners",
        label: "Aligner cleaning photo",
        kind: "image",
      },
    },
    {
      id: "custom",
      label: "Customised aligners",
      description: "Made for the shape of your teeth.",
      detail:
        "Each set is planned around your smile so the trays follow your treatment sequence.",
      media: {
        src: "/invisalign/benefit-custom.jpg",
        alt: "Custom clear aligner and storage case",
        label: "Custom aligner photo",
        kind: "image",
      },
    },
    {
      id: "digital",
      label: "Digital treatment planning",
      description: "See the plan before you start.",
      detail:
        "Digital scans help map tooth movement and review the treatment path with you.",
      media: {
        src: "/invisalign/benefit-digital.jpg",
        alt: "Digital orthodontic consultation and treatment planning",
        label: "Digital planning photo",
        kind: "image",
      },
    },
  ] as InvisalignHighlight[],
} as const;

export const invisalignWhyChoose = {
  sectionLabel: invisalignDescription.title,
  h1: invisalignHero.h1,
  subheading: invisalignHero.subheading,
  highlights: invisalignDescription.highlights,
  cta: invisalignHero.cta,
  mediaLabel: "Invisalign hero animation",
};

export type InvisalignCompareRow = {
  braces: string;
  invisalign: string;
};

/** Section 6 – Compare */
export const invisalignComparison = {
  h2: "Traditional Braces vs Clear Aligners",
  columns: {
    braces: "Traditional Braces",
    invisalign: "Invisalign",
  },
  rows: [
    { braces: "Metal brackets and wires", invisalign: "Clear, transparent trays" },
    { braces: "Fixed throughout treatment", invisalign: "Removable for eating and cleaning" },
    {
      braces: "Some eating adjustments while wearing braces",
      invisalign: "Eat freely when aligners are removed",
    },
    {
      braces: "Requires bracket and wire maintenance",
      invisalign: "Requires consistent aligner wear",
    },
  ] as InvisalignCompareRow[],
  closingHeading: "Two Treatment Options. One Goal – A Healthier, Straighter Smile.",
  cta: "Find Your Best Fit",
  split: {
    headline: {
      left: "Braces",
      centerLead: "Which is",
      vs: "VS",
      centerTail: "for You?",
      right: "Aligners",
    },
    sidePills: {
      braces: "Braces",
      aligners: "Aligners",
    },
    footerTagline: "Straight teeth. Confident you.",
  },
  icons: {
    braces: {
      src: "/invisalign/icon-braces.png",
      alt: "Traditional braces icon",
    },
    aligners: {
      src: "/invisalign/icon-aligners.png",
      alt: "Clear aligner icon",
    },
  },
} as const;

export type InvisalignProcessStep = {
  step: string;
  heading: string;
  description: string;
  iconSlotId: string;
  hoverPreview: {
    src?: string;
    alt: string;
    label: string;
  };
};

/** Section 3 – Smile journey */
export const invisalignProcess = {
  h2: "Your Smile Journey",
  sectionLabel: "Invisalign Treatment Process",
  subheading: "How patients get started with clear aligners at iLUMNA.",
  mediaLabel: "Treatment process overview (GIF or video)",
  showcase: {
    eyebrow: "Before and after",
    title: "See the smile change",
    hint: "Drag the handle, or choose Before, Compare, and After, to see misaligned teeth become aligned.",
    caption: "Misaligned teeth to a straighter smile. Drag to compare.",
    beforeAfter: {
      before: "/invisalign/journey-before.jpg",
      after: "/invisalign/journey-after.jpg",
      beforeAlt: "Misaligned teeth before clear aligner treatment",
      afterAlt: "Aligned teeth after clear aligner treatment",
    },
    placeholders: [
      {
        id: "consult-slot",
        src: "/invisalign/journey-consult.jpg",
        label: "Consultation photo",
        alt: "Patient booking a free Invisalign consultation",
      },
      {
        id: "scan-slot",
        src: "/invisalign/journey-scan.jpg",
        label: "Digital scan photo",
        alt: "Patient receiving a digital dental scan",
      },
      {
        id: "progress-slot",
        src: "/invisalign/journey-progress.jpg",
        label: "Progress visit photo",
        alt: "Reviewing smile progress during a consultation",
      },
    ],
  },
  steps: [
    {
      step: "01",
      heading: "Book Your Free Consultation",
      description: "Start with a conversation about your smile.",
      iconSlotId: "step-01-consult",
      hoverPreview: {
        src: "/invisalign/journey-consult.jpg",
        alt: "Patient booking a free Invisalign consultation",
        label: "Consultation photo",
      },
    },
    {
      step: "02",
      heading: "Get Your Digital Scan",
      description: "Precise digital scan of your teeth.",
      iconSlotId: "step-02-scan",
      hoverPreview: {
        src: "/invisalign/journey-scan.jpg",
        alt: "Patient receiving a digital dental scan",
        label: "Digital scan photo",
      },
    },
    {
      step: "03",
      heading: "Receive Your Personalised Treatment Plan",
      description: "A plan tailored to your smile.",
      iconSlotId: "step-03-plan",
      hoverPreview: {
        src: "/invisalign/journey-plan.jpg",
        alt: "Dentist reviewing a digital treatment plan with a patient",
        label: "Planning visual",
      },
    },
    {
      step: "04",
      heading: "Get Your Custom Invisalign Aligners",
      description: "Your customised clear aligners.",
      iconSlotId: "step-04-aligners",
      hoverPreview: {
        src: "/invisalign/journey-aligners.jpg",
        alt: "Custom clear aligner and storage case",
        label: "Aligner fitting photo",
      },
    },
    {
      step: "05",
      heading: "Track Your Progress",
      description: "Reviews and progress checks along the way.",
      iconSlotId: "step-05-progress",
      hoverPreview: {
        src: "/invisalign/journey-progress.jpg",
        alt: "Reviewing smile progress during a consultation",
        label: "Progress visit photo",
      },
    },
    {
      step: "06",
      heading: "Reveal Your New Smile",
      description: "Complete your planned transformation.",
      iconSlotId: "step-06-smile",
      hoverPreview: {
        src: "/invisalign/journey-smile.jpg",
        alt: "Patient smiling with clear aligners",
        label: "New smile photo",
      },
    },
  ] as InvisalignProcessStep[],
  closingHeading: "Ready to Begin Your Smile Transformation?",
} as const;

/** Section 4 – Transformations */
export const invisalignTransformations = {
  eyebrow: "Patient transformations",
  title: "Real Smiles, Real Results",
  description:
    "Actual patient journeys with Invisalign and clear aligner care at our Jayanagar clinic. More photos can be added as you share them.",
  beforeAfter: {
    before: "/invisalign/journey-before.jpg",
    after: "/invisalign/journey-after.jpg",
    beforeAlt: "Misaligned teeth before clear aligner treatment",
    afterAlt: "Aligned teeth after clear aligner treatment",
  },
  gallery: [
    {
      id: "consult",
      src: CONSULTATION_PHOTO,
      alt: "Dr. Inchara with a patient during consultation",
      label: "Doctor–patient consultation",
    },
    {
      id: "aligner-wear",
      src: "/invisalign/compare-invisalign.jpg",
      alt: "Patient wearing clear Invisalign aligners",
      label: "Wearing aligners",
    },
    {
      id: "aligner-hold",
      src: undefined as string | undefined,
      alt: "Patient holding aligner trays",
      label: "Holding aligners — photo slot",
    },
  ],
} as const;

export const invisalignDeliveryPhotos = [
  {
    id: "delivery-1",
    src: "/invisalign/delivery-1.jpg",
    title: "Aligner kit handover",
    caption: "A patient receiving a custom clear aligner kit with Dr. Inchara Vadegadde.",
    alt: "Dr. Inchara Vadegadde handing a clear aligner kit to a patient at iLUMNA Dental",
  },
  {
    id: "delivery-2",
    src: "/invisalign/delivery-2.jpg",
    title: "Custom kit delivery",
    caption: "Clinic delivery day with a personalised Invisalign kit.",
    alt: "Dr. Inchara Vadegadde handing a custom Invisalign kit to a patient",
  },
  {
    id: "delivery-3",
    src: "/invisalign/delivery-3.jpg",
    title: "Smile journey start",
    caption: "Patients collecting their clear aligners at the Jayanagar clinic.",
    alt: "Dr. Inchara Vadegadde with a patient holding a clear aligner kit",
  },
] as const;

/** Section 5 – Reviews */
export const invisalignGoogleReview = {
  eyebrow: "Patient reviews",
  title: "Real Experiences from Invisalign Patients",
  image: {
    src: invisalignDeliveryPhotos[0].src,
    alt: invisalignDeliveryPhotos[0].alt,
    label: "Doctor with patient photo",
  },
  photos: invisalignDeliveryPhotos,
  rating: 5,
  quote:
    "Dr. Inchara walked me through every step of my clear aligner treatment. The scans, planning, and aligner changes were smooth — I always felt informed and comfortable at the Jayanagar clinic.",
  author: "Ananya R.",
  treatment: "Invisalign · Clear aligners",
  postedAgo: "1 month ago",
  cta: "Read more on Google",
} as const;

/** Patient delivery moments — shown with reviews */
export const invisalignPatientDeliveries = {
  eyebrow: "Real clinic moments",
  title: "Real Invisalign Patient Deliveries",
  description:
    "Patients receiving their custom clear aligners with Dr. Inchara Vadegadde at iLUMNA Dental, Jayanagar.",
  photos: invisalignDeliveryPhotos,
  ctaHeading: "What are you waiting for? You could be the next one!",
  cta: "Book Your Invisalign Consultation Today",
  trustLine: "Actual clinic photos · Dr. Inchara Vadegadde · iLUMNA Dental, Jayanagar",
} as const;

/** Section 7 – Final CTA */
export const invisalignFinalCta = {
  heading: "Ready for a Beautiful Smile and a More Confident You?",
  cta: "Book Your FREE Consultation",
} as const;

export type InvisalignMediaKey =
  | "invisalign-hero"
  | "invisalign-compare-braces"
  | "invisalign-compare-invisalign";

export type InvisalignMediaAsset = {
  src?: string;
  alt: string;
  kind?: "image" | "gif";
  label: string;
};

export const invisalignMediaAssets: Record<InvisalignMediaKey, InvisalignMediaAsset> = {
  "invisalign-hero": {
    src: "/invisalign/clear-aligner-hero.gif",
    alt: "Clear Invisalign aligner tray animation",
    kind: "gif",
    label: "Invisalign hero animation",
  },
  "invisalign-compare-braces": {
    src: "/invisalign/compare-braces.jpg",
    alt: "Young patient smiling with traditional metal braces at the dental clinic",
    kind: "image",
    label: "Traditional braces photo",
  },
  "invisalign-compare-invisalign": {
    src: "/invisalign/compare-invisalign.jpg",
    alt: "Smile with clear Invisalign aligners",
    kind: "image",
    label: "Clear aligner photo",
  },
};