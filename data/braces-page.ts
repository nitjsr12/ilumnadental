/** Slug preserved for existing routes / nav links */
import { TREATMENT_SLUGS } from "@/data/treatment-slugs";
export const BRACES_TREATMENT_SLUG = TREATMENT_SLUGS.braces;

export const bracesPageMeta = {
  title: "Dental Braces in Bangalore",
  description:
    "Correct your teeth alignment and bite with personalised orthodontic care at iLUMNA Dental, Bangalore. Book a free consultation.",
} as const;

export type BracesHighlight = {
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

export const bracesHero = {
  eyebrow: "Orthodontics · Bangalore",
  h1: "Dental Braces in Bangalore",
  tagline: "Straighter Teeth. Confident You.",
  subheading:
    "Correct your teeth alignment and bite with personalised orthodontic care — metal, ceramic, and self-ligating braces tailored to your smile at iLUMNA Dental.",
  cta: "Book a FREE Consultation",
  stats: [
    { label: "Care For", value: "Teens & Adults" },
    { label: "Options", value: "Metal · Ceramic · Self-Ligating" },
    { label: "Planning", value: "Digital 3D Assessment" },
  ],
} as const;

export type BracesTypeOption = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  bestFor: string;
  tone: "teal" | "sky" | "violet";
  image: {
    src: string;
    alt: string;
  };
};

export const bracesTypes = {
  eyebrow: "Tailored Options",
  title: "Types of Dental Braces We Offer",
  subheading:
    "Every smile is unique. During your free consultation, we help you choose the braces system that fits your alignment goals, comfort, and lifestyle.",
  cta: "Ask About This Option",
  options: [
    {
      id: "metal",
      badge: "Most Versatile",
      title: "Metal Braces",
      subtitle: "Modern low-profile stainless steel",
      description:
        "Today's metal braces are sleeker and more comfortable than ever. They offer reliable precision for everything from simple crowding to complex bite corrections.",
      features: [
        "Effective for mild to complex alignment cases",
        "Durable, low-profile brackets for steady control",
        "Optional subtle silver or colourful elastic bands",
      ],
      bestFor: "Teens, adults & comprehensive bite correction",
      tone: "sky",
      image: {
        src: "/braces/type-metal.jpg",
        alt: "Modern low-profile stainless steel metal braces on a dental arch model",
      },
    },
    {
      id: "ceramic",
      badge: "Most Discreet",
      title: "Ceramic Braces",
      subtitle: "Tooth-coloured aesthetic brackets",
      description:
        "Ceramic braces work just like traditional braces but use translucent, tooth-coloured brackets that blend naturally with your enamel for a subtle appearance.",
      features: [
        "Blends smoothly with natural tooth shade",
        "Strong fixed control with a softer visual look",
        "Popular choice for college students & professionals",
      ],
      bestFor: "Patients wanting subtle fixed orthodontic care",
      tone: "teal",
      image: {
        src: "/braces/type-ceramic.jpg",
        alt: "Discreet tooth-coloured ceramic braces on a dental arch model",
      },
    },
    {
      id: "self-ligating",
      badge: "Low Friction",
      title: "Self-Ligating Braces",
      subtitle: "Precision sliding clip brackets",
      description:
        "Designed without elastic ties, self-ligating brackets hold the archwire with a built-in sliding clip for gentle tooth movement and easier everyday brushing.",
      features: [
        "No elastic rings to trap plaque or stain",
        "Smoother bracket profile for everyday comfort",
        "Streamlined periodic adjustment visits",
      ],
      bestFor: "Comfort-focused & busy schedules",
      tone: "violet",
      image: {
        src: "/braces/type-self-ligating.jpg",
        alt: "Self-ligating orthodontic braces with built-in sliding clips on a dental model",
      },
    },
  ] as BracesTypeOption[],
} as const;

export const bracesDescription = {
  eyebrow: "A Straighter Smile Starts Here",
  title: "A Straighter Smile Starts Here",
  subheading: "Advanced orthodontic care with personalised treatment planning.",
  highlights: [
    {
      id: "alignment",
      label: "Improved teeth alignment",
      description: "Guide teeth into a healthier position.",
      detail:
        "Braces apply steady, controlled force so crowded, spaced, or crooked teeth can move into better alignment.",
      media: {
        src: "/braces/patient-braces.jpg",
        alt: "Patient smiling with traditional metal braces",
        label: "Braces smile photo",
        kind: "image",
      },
    },
    {
      id: "bite",
      label: "Better bite and chewing function",
      description: "Support a more comfortable bite.",
      detail:
        "Orthodontic care can improve how the upper and lower teeth meet, which supports chewing and everyday comfort.",
      media: {
        src: "/braces/before.jpg",
        alt: "Misaligned teeth before orthodontic treatment",
        label: "Bite and alignment photo",
        kind: "image",
        fit: "contain",
      },
    },
    {
      id: "plan",
      label: "Personalised treatment plans",
      description: "A plan built around your teeth and bite.",
      detail:
        "Your braces plan is based on your alignment, bite, and smile goals, then reviewed with you before treatment begins.",
      media: {
        src: "/braces/plan.jpg",
        alt: "Dentist reviewing a digital orthodontic treatment plan with a patient",
        label: "Treatment planning photo",
        kind: "image",
      },
    },
    {
      id: "monitoring",
      label: "Regular progress monitoring",
      description: "Adjustments and reviews along the way.",
      detail:
        "Scheduled visits let the team check tooth movement, adjust the braces, and keep treatment on track.",
      media: {
        src: "/braces/scan.jpg",
        alt: "Digital dental scan during an orthodontic assessment",
        label: "Progress monitoring photo",
        kind: "image",
      },
    },
  ] as BracesHighlight[],
} as const;

export type BracesCompareRow = {
  braces: string;
  aligners: string;
};

export const bracesComparison = {
  h2: "Braces vs Clear Aligners",
  subheading:
    "Compare fixed dental braces and removable clear aligners side by side to see which orthodontic option fits your lifestyle and smile goals.",
  columns: {
    braces: "Braces",
    aligners: "Clear Aligners",
  },
  rows: [
    {
      braces: "Fixed brackets and wires",
      aligners: "Nearly invisible and removable",
    },
    {
      braces: "Suitable for a wide range of alignment concerns",
      aligners: "Convenient for eating and cleaning",
    },
    {
      braces: "Regular adjustments",
      aligners: "Customised transparent trays",
    },
  ] as BracesCompareRow[],
  closingHeading: "Two Treatment Options. One Goal – A Straighter, More Confident Smile.",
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
    footerTagline: "Straighter teeth. Confident you.",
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
  media: {
    braces: {
      src: "/braces/patient-braces.jpg",
      alt: "Young patient smiling with traditional metal braces at the dental clinic",
      label: "Braces photo",
    },
    aligners: {
      src: "/braces/compare-aligners.jpg",
      alt: "Smile with clear aligners",
      label: "Clear aligner photo",
    },
  },
} as const;

export type BracesProcessStep = {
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

export const bracesProcess = {
  h2: "Your Braces Treatment Journey",
  sectionLabel: "Braces Treatment Process",
  subheading: "How patients start orthodontic care with braces at iLUMNA Dental.",
  showcase: {
    eyebrow: "Treatment results",
    title: "With braces, then your new smile",
    hint: "Drag to compare teeth with braces during treatment and aligned results after care. Photograph shown with patient consent.",
    caption: "Drag the handle or choose Before, Compare, and After.",
    beforeAfter: {
      before: "/braces/braces-with-braces.jpg",
      after: "/braces/braces-after-result.jpg",
      beforeAlt: "Close-up of teeth with metal braces during orthodontic treatment",
      afterAlt: "Close-up of straight, aligned teeth after braces treatment",
    },
    defaultMomentId: "placement-slot",
    moments: [
      {
        id: "consult-slot",
        src: "/braces/consult.jpg",
        label: "Consultation",
        alt: "Dentist discussing a dental braces model during a consultation",
      },
      {
        id: "scan-slot",
        src: "/braces/scan.jpg",
        label: "Digital assessment",
        alt: "Patient receiving a 3D digital dental scan during orthodontic assessment",
      },
      {
        id: "plan-slot",
        src: "/braces/plan.jpg",
        label: "Treatment plan",
        alt: "Dentist reviewing a personalised orthodontic treatment plan",
      },
      {
        id: "placement-slot",
        src: "/braces/patient-braces.jpg",
        label: "Braces placement",
        alt: "Patient smiling with braces after placement at the clinic",
      },
      {
        id: "adjustments-slot",
        src: "/braces/adjustments.jpg",
        label: "Regular adjustments",
        alt: "Dentist gently checking and adjusting stainless steel braces during a follow-up visit",
      },
      {
        id: "smile-slot",
        src: "/braces/braces-after-result.jpg",
        label: "Finished smile",
        alt: "Aligned teeth after completing braces treatment",
      },
    ],
  },
  steps: [
    {
      step: "01",
      heading: "Book Your Consultation",
      description: "Discuss your smile and alignment concerns.",
      iconSlotId: "step-01-consult",
      hoverPreview: {
        src: "/braces/consult.jpg",
        alt: "Patient booking a free braces consultation",
        label: "Consultation photo",
      },
    },
    {
      step: "02",
      heading: "Digital Assessment",
      description: "Evaluate your teeth and bite.",
      iconSlotId: "step-02-scan",
      hoverPreview: {
        src: "/braces/scan.jpg",
        alt: "Patient receiving a digital dental scan",
        label: "Digital assessment photo",
      },
    },
    {
      step: "03",
      heading: "Personalised Treatment Plan",
      description: "Understand your recommended treatment.",
      iconSlotId: "step-03-plan",
      hoverPreview: {
        src: "/braces/plan.jpg",
        alt: "Dentist reviewing a personalised orthodontic treatment plan",
        label: "Treatment plan photo",
      },
    },
    {
      step: "04",
      heading: "Braces Placement",
      description: "Begin your teeth-straightening journey.",
      iconSlotId: "step-04-braces",
      hoverPreview: {
        src: "/braces/patient-braces.jpg",
        alt: "Patient smiling with braces after placement",
        label: "Braces placement photo",
      },
    },
    {
      step: "05",
      heading: "Regular Adjustments",
      description: "Monitor and guide your progress.",
      iconSlotId: "step-05-progress",
      hoverPreview: {
        src: "/braces/adjustments.jpg",
        alt: "Dentist gently checking and adjusting stainless steel braces during a follow-up visit",
        label: "Regular adjustments",
      },
    },
    {
      step: "06",
      heading: "Reveal Your New Smile",
      description: "Complete treatment and maintain your results.",
      iconSlotId: "step-06-smile",
      hoverPreview: {
        src: "/braces/braces-after-result.jpg",
        alt: "Aligned teeth after orthodontic treatment",
        label: "New smile photo",
      },
    },
  ] as BracesProcessStep[],
} as const;

export const bracesGoogleReview = {
  eyebrow: "Patient reviews",
  title: "What Patients Say About Care at iLUMNA",
  rating: 5,
  quote:
    "Everything was explained clearly and made sure that I was comfortable during the treatment. The staff were friendly and the overall experience was smooth.",
  author: "Tharini Valavan",
  treatment: "Google review · iLUMNA Dental",
  postedAgo: "2 weeks ago",
  photos: [
    {
      id: "braces-patient",
      src: "/braces/patient-braces.jpg",
      title: "Braces care",
      alt: "Patient smiling with braces at the dental clinic",
    },
    {
      id: "consult",
      src: "/braces/consult.jpg",
      title: "Personalised consultation",
      alt: "Dentist discussing a dental braces model with a patient",
    },
    {
      id: "adjustments",
      src: "/braces/adjustments.jpg",
      title: "Gentle adjustments",
      alt: "Dentist gently adjusting dental braces during a check-up",
    },
  ],
  cta: "Read more on Google",
} as const;

export const bracesFinalCta = {
  heading: "Ready for a Straighter Smile?",
  description: "Book your FREE orthodontic consultation at iLUMNA Dental, Bangalore.",
  cta: "Book Your FREE Consultation",
  phoneLabel: "+91 74114 11069",
} as const;

export const bracesMediaAssets = {
  hero: {
    src: "/braces/hero-braces.jpg",
    alt: "Dental braces on upper and lower teeth models",
    label: "Braces animation / video slot",
  },
} as const;
