import { TREATMENT_SLUGS } from "@/data/treatment-slugs";
import { testimonials } from "@/data/testimonials";

export const ROOT_CANAL_TREATMENT_SLUG = TREATMENT_SLUGS.rootCanal;

export const rootCanalPageMeta = {
  title: "Painless Root Canal Treatment in Bangalore – Save Your Natural Tooth",
  description:
    "Comfort-first painless root canal treatment with advanced rotary instruments at iLUMNA Dental, Bangalore. Many cases completed in a single ~40-minute sitting.",
} as const;

export type RootCanalHighlight = {
  id: string;
  label: string;
  description: string;
  detail: string;
  media: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
  };
};

export const rootCanalHero = {
  eyebrow: "Endodontics · Bangalore",
  h1: "Painless Root Canal Treatment",
  tagline: "Save Your Tooth. Relieve Pain Comfortably.",
  subheading:
    "Relieve severe toothache and preserve your natural tooth with modern, gentle endodontic care — many root canals are completed in a single focused visit.",
  cta: "Book a Consultation",
  stats: [
    { label: "Experience", value: "Gentle & Comfort-First" },
    { label: "Duration", value: "Single Sitting · ~40 Mins" },
    { label: "Focus", value: "Save Your Natural Tooth" },
  ],
} as const;

export const rootCanalDescription = {
  eyebrow: "Comfort-First Endodontics",
  title: "Modern Root Canals Feel Calm & Manageable",
  subheading:
    "Advanced rotary instruments, digital imaging, and gentle local anaesthesia let us treat infection quickly while keeping you completely at ease.",
  highlights: [
    {
      id: "painless",
      label: "100% comfort-focused painless care",
      description: "Thorough numbing before treatment begins.",
      detail:
        "We take extra care with local anaesthesia and check in throughout the visit so the experience feels calm, reassuring, and pain-free.",
      media: {
        src: "/patient-trust-hero.jpg",
        alt: "Gentle clinical dental examination at iLUMNA Dental",
        fit: "cover",
      },
    },
    {
      id: "single-sitting",
      label: "Single sitting · ~40 minutes",
      description: "Efficient care with rotary endodontics.",
      detail:
        "Modern precision instruments allow many uncomplicated root canal treatments to be cleaned, shaped, and sealed in just one visit.",
      media: {
        src: "/treatment-hover/root-canal.jpg",
        alt: "Modern rotary endodontic root canal cross-section illustration",
        fit: "contain",
      },
    },
    {
      id: "digital-xray",
      label: "Digital diagnostics & precision",
      description: "Clear imaging to map every canal.",
      detail:
        "Digital X-rays help identify the exact source of pain and guide thorough cleaning so the tooth can heal reliably.",
      media: {
        src: "/about-home-operatory.jpg",
        alt: "Modern dental operatory displaying panoramic X-ray imaging",
        fit: "cover",
      },
    },
    {
      id: "crown-protection",
      label: "Strengthened with a natural crown",
      description: "Long-term protection for chewing.",
      detail:
        "After sealing the canal, a custom tooth-coloured crown restores strength and seals the tooth so you can chew comfortably again.",
      media: {
        src: "/treatment-hover/dentures-crowns.jpg",
        alt: "Custom tooth-coloured dental crown protecting a treated tooth",
        fit: "contain",
      },
    },
  ] as RootCanalHighlight[],
} as const;

export type RootCanalOption = {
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
    fit?: "cover" | "contain";
  };
};

export const rootCanalOptions = {
  eyebrow: "Endodontic Solutions",
  title: "Comprehensive Root Canal & Tooth-Saving Care",
  subheading:
    "Every tooth is evaluated carefully with digital imaging so you receive the gentlest, most predictable plan to eliminate pain and keep your smile intact.",
  cta: "Ask About This Option",
  options: [
    {
      id: "single-sitting-rct",
      badge: "Most Common",
      title: "Single-Sitting Root Canal",
      subtitle: "Completed in about 40 minutes",
      description:
        "When infection is localised, rotary cleaning and sealing can often be completed in a single comfortable appointment with quick pain relief.",
      features: [
        "Gentle numbing for a stress-free visit",
        "Rotary precision cleaning & sealing",
        "Fewer appointments and faster relief",
      ],
      bestFor: "Acute toothache, deep decay & cracked teeth",
      tone: "teal",
      image: {
        src: "/treatment-hover/root-canal.jpg",
        alt: "Illustration of single-sitting rotary root canal procedure",
        fit: "contain",
      },
    },
    {
      id: "crown-restoration",
      badge: "Lasting Strength",
      title: "Protective Dental Crown",
      subtitle: "Natural ceramic cap after RCT",
      description:
        "A root-canal-treated tooth benefits from a custom crown that reinforces thin enamel, prevents fracture, and blends seamlessly with surrounding teeth.",
      features: [
        "Custom shade-matched zirconia or ceramic",
        "Restores confident chewing pressure",
        "Seals out bacteria for long-term protection",
      ],
      bestFor: "Molars & heavily restored teeth after RCT",
      tone: "sky",
      image: {
        src: "/treatment-hover/dentures-crowns.jpg",
        alt: "Custom tooth-coloured dental crown restoration illustration",
        fit: "contain",
      },
    },
    {
      id: "retreatment",
      badge: "Precision Care",
      title: "Complex & Re-Treatment Care",
      subtitle: "Rescue previously treated teeth",
      description:
        "If an older root canal becomes re-infected or feels tender, careful digital assessment and precision re-treatment can help save the natural tooth.",
      features: [
        "Detailed X-ray evaluation of hidden canals",
        "Thorough disinfection and modern re-sealing",
        "Conservative alternative to extraction",
      ],
      bestFor: "Recurring discomfort in previously treated teeth",
      tone: "violet",
      image: {
        src: "/treatment-hover/dental-implants.jpg",
        alt: "Healthy white restored tooth with precision dental wand",
        fit: "contain",
      },
    },
  ] as RootCanalOption[],
} as const;

export type RootCanalProcessStep = {
  step: string;
  heading: string;
  description: string;
  iconSlotId: string;
  preview: {
    src: string;
    alt: string;
    label: string;
  };
};

export const rootCanalProcess = {
  sectionLabel: "Root Canal Process",
  h2: "Your Comfort-First Root Canal Journey",
  subheading: "A calm, transparent step-by-step visit focused on fast relief and keeping your natural tooth.",
  steps: [
    {
      step: "01",
      heading: "Exam & Digital X-Ray",
      description: "Pinpoint the exact cause of pain with gentle examination and imaging.",
      iconSlotId: "step-01-exam",
      preview: {
        src: "/about-home-operatory.jpg",
        alt: "Modern operatory displaying panoramic dental X-ray",
        label: "Digital diagnostics & clarity",
      },
    },
    {
      step: "02",
      heading: "Gentle Local Numbing",
      description: "Ensure the tooth and surrounding area are completely comfortable.",
      iconSlotId: "step-02-numb",
      preview: {
        src: "/dr-inchara-portrait.jpg",
        alt: "Dr. Inchara Satish at iLUMNA Dental",
        label: "Calm, reassuring care",
      },
    },
    {
      step: "03",
      heading: "Precision Canal Cleaning",
      description: "Gently remove infected tissue and clean the canals using rotary tools.",
      iconSlotId: "step-03-clean",
      preview: {
        src: "/treatment-hover/root-canal.jpg",
        alt: "Cross-section showing gentle rotary canal cleaning",
        label: "Rotary endodontic precision",
      },
    },
    {
      step: "04",
      heading: "Sealing the Tooth",
      description: "Fill and seal the clean canals to prevent future re-infection.",
      iconSlotId: "step-04-seal",
      preview: {
        src: "/patient-trust-hero.jpg",
        alt: "Clinical dental care sealing a treated tooth",
        label: "Complete protective seal",
      },
    },
    {
      step: "05",
      heading: "Crown Protection",
      description: "Restore full strength and natural appearance with a custom crown.",
      iconSlotId: "step-05-crown",
      preview: {
        src: "/treatment-hover/dentures-crowns.jpg",
        alt: "Custom crown protecting a tooth after root canal treatment",
        label: "Long-term chewing strength",
      },
    },
  ] as RootCanalProcessStep[],
} as const;

export const rootCanalComparison = {
  h2: "Saving Your Tooth vs Extraction",
  subheading:
    "Whenever a natural tooth can be reliably saved, preserving it with a root canal keeps your bite balanced and avoids extra replacement procedures.",
  columns: {
    rct: "Root Canal (Save Tooth)",
    extraction: "Tooth Extraction",
  },
  rows: [
    {
      rct: "Keeps your natural tooth root and jawbone support",
      extraction: "Leaves a gap that can cause bone loss over time",
    },
    {
      rct: "Maintains natural chewing feel and alignment",
      extraction: "Neighbouring teeth may gradually drift into space",
    },
    {
      rct: "Often completed in a single ~40-minute sitting",
      extraction: "Requires healing plus implant or bridge planning",
    },
    {
      rct: "More cost-effective long term than replacement",
      extraction: "May lead to higher total cost to replace the tooth",
    },
  ],
  closingHeading: "Experiencing Tooth Pain or Sensitivity? Get Gentle Relief Today.",
  cta: "Book Your Consultation",
  split: {
    headline: {
      left: "Root Canal",
      centerLead: "Which is",
      vs: "VS",
      centerTail: "for You?",
      right: "Extraction",
    },
    sidePills: {
      rct: "Save Your Tooth",
      extraction: "Remove Tooth",
    },
    footerTagline: "Fast pain relief. Calm visit. Natural tooth preserved.",
  },
  media: {
    rct: {
      src: "/treatment-hover/root-canal.jpg",
      alt: "Root canal cross-section saving a natural tooth",
    },
    extraction: {
      src: "/treatment-hover/dentures-crowns.jpg",
      alt: "Bridge and crown replacement options needed after tooth loss",
    },
  },
} as const;

// Put the 3 genuine root canal patient stories first!
const rctReviewIds = ["abhishek-gowda", "veerendra-palegar", "nayana-k"];
const orderedReviews = [
  ...testimonials.filter((t) => rctReviewIds.includes(t.id)),
  ...testimonials.filter((t) => !rctReviewIds.includes(t.id)),
];

export const rootCanalReviews = {
  eyebrow: "Root Canal Patient Reviews",
  title: "Real Stories of Painless Relief",
  photos: [
    {
      id: "clinical-care",
      src: "/patient-trust-hero.jpg",
      title: "Gentle, comfort-first clinical care",
      alt: "Clinical dental care at iLUMNA Dental",
    },
    {
      id: "operatory",
      src: "/about-home-operatory.jpg",
      title: "Modern digital diagnostics suite",
      alt: "Modern operatory with panoramic X-ray screen",
    },
    {
      id: "dr-inchara",
      src: "/dr-inchara-portrait.jpg",
      title: "Dr. Inchara Satish · iLUMNA Dental",
      alt: "Dr. Inchara Satish at iLUMNA Dental",
    },
  ],
  reviews: orderedReviews.map((item) => ({
    id: item.id,
    quote: item.quote,
    author: item.author,
    treatment: item.treatment ?? "iLUMNA Dental",
    rating: item.rating ?? 5,
    postedAgo: item.postedAgo ?? "",
  })),
  cta: "Read More on Google",
} as const;

export const rootCanalFinalCta = {
  heading: "Tooth Pain? We Can Help — Comfortably.",
  description:
    "Book your painless root canal consultation at iLUMNA Dental, Bangalore. Many cases are resolved in a single visit.",
  cta: "Book Your Consultation",
  phoneLabel: "+91 74114 11069",
} as const;

export const rootCanalMediaAssets = {
  hero: {
    src: "/treatment-hover/root-canal.jpg",
    alt: "Painless rotary root canal treatment cross-section illustration",
  },
} as const;

/** Backward-compatible export */
export const rootCanalPremiumContent = {
  hero: {
    eyebrow: rootCanalHero.eyebrow,
    h1: rootCanalHero.h1,
    subheading: rootCanalHero.subheading,
    cta: rootCanalHero.cta,
    media: {
      src: rootCanalMediaAssets.hero.src,
      kind: "image" as const,
      alt: rootCanalMediaAssets.hero.alt,
      label: "Root canal procedure visual",
      poster: rootCanalMediaAssets.hero.src,
    },
  },
  intro: {
    title: rootCanalDescription.title,
    description: rootCanalDescription.subheading,
  },
  usps: rootCanalOptions.options.map((o) => ({
    id: o.id,
    title: o.title,
    detail: o.description,
    tone: o.tone === "violet" ? ("blue" as const) : o.tone === "sky" ? ("gold" as const) : ("teal" as const),
  })),
  clinicalGallery: {
    title: "Inside iLUMNA",
    description: "Modern endodontic diagnostics and comfort-first care.",
    items: [
      {
        id: "rct-01",
        src: "/about-home-operatory.jpg",
        label: "Digital diagnostics",
        alt: "Modern operatory with X-ray",
      },
      {
        id: "rct-02",
        src: "/patient-trust-hero.jpg",
        label: "Comfort-first care",
        alt: "Gentle clinical examination",
      },
    ],
  },
  reviews: {
    title: rootCanalReviews.title,
    subtitle: "Real experiences from patients who chose painless care at iLUMNA.",
    testimonialIds: ["abhishek-gowda", "veerendra-palegar", "nayana-k"],
    image: {
      src: "/patient-trust-hero.jpg",
      alt: "Clinical care at iLUMNA Dental",
    },
  },
  finalCta: {
    heading: rootCanalFinalCta.heading,
    cta: rootCanalFinalCta.cta,
  },
} as const;
