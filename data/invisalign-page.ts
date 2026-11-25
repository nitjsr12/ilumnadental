import { images } from "@/lib/images";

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
    { id: "invisible", label: "Invisible appearance" },
    { id: "removable", label: "Removable. Flexible. Convenient." },
    { id: "custom", label: "Customised aligners" },
    { id: "digital", label: "Digital treatment planning" },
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
  steps: [
    {
      step: "01",
      heading: "Book Your Free Consultation",
      description: "Start with a conversation about your smile.",
      iconSlotId: "step-01-consult",
      hoverPreview: {
        src: CONSULTATION_PHOTO,
        alt: "Consultation at iLUMNA Dental",
        label: "Consultation photo",
      },
    },
    {
      step: "02",
      heading: "Get Your Digital Scan",
      description: "Precise digital scan of your teeth.",
      iconSlotId: "step-02-scan",
      hoverPreview: {
        alt: "Digital scanning",
        label: "Digital scan photo",
      },
    },
    {
      step: "03",
      heading: "Receive Your Personalised Treatment Plan",
      description: "A plan tailored to your smile.",
      iconSlotId: "step-03-plan",
      hoverPreview: {
        alt: "Treatment planning",
        label: "Planning visual",
      },
    },
    {
      step: "04",
      heading: "Get Your Custom Invisalign Aligners",
      description: "Your customised clear aligners.",
      iconSlotId: "step-04-aligners",
      hoverPreview: {
        src: "/invisalign/compare-invisalign.jpg",
        alt: "Patient with clear aligners",
        label: "Aligner fitting photo",
      },
    },
    {
      step: "05",
      heading: "Track Your Progress",
      description: "Reviews and progress checks along the way.",
      iconSlotId: "step-05-progress",
      hoverPreview: {
        alt: "Progress review",
        label: "Progress visit photo",
      },
    },
    {
      step: "06",
      heading: "Reveal Your New Smile",
      description: "Complete your planned transformation.",
      iconSlotId: "step-06-smile",
      hoverPreview: {
        src: images.smileTransformAfter,
        alt: "Smile after treatment",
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
    before: images.smileTransformBefore,
    after: images.smileTransformAfter,
    beforeAlt: "Smile before clear aligner treatment",
    afterAlt: "Smile after clear aligner treatment",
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

/** Section 5 – Reviews */
export const invisalignGoogleReview = {
  eyebrow: "Patient reviews",
  title: "Real Experiences from Invisalign Patients",
  image: {
    src: CONSULTATION_PHOTO,
    alt: "Dr. Inchara with a patient during consultation at iLUMNA Dental, Jayanagar",
    label: "Doctor with patient photo",
  },
  rating: 5,
  quote:
    "Dr. Inchara walked me through every step of my clear aligner treatment. The scans, planning, and aligner changes were smooth — I always felt informed and comfortable at the Jayanagar clinic.",
  author: "Ananya R.",
  treatment: "Invisalign · Clear aligners",
  postedAgo: "1 month ago",
  cta: "Read more on Google",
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