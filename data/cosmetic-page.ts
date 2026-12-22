import { TREATMENT_SLUGS } from "@/data/treatment-slugs";
import { testimonials } from "@/data/testimonials";

export const COSMETIC_TREATMENT_SLUG = TREATMENT_SLUGS.cosmeticLaser;

export const cosmeticPageMeta = {
  title: "Cosmetic & Laser Dentistry in Bangalore – Smile Design & Whitening",
  description:
    "Enhance your smile with professional teeth whitening, custom porcelain veneers, gum contouring, and gentle laser-assisted dentistry at iLUMNA Dental, Bangalore.",
} as const;

export type CosmeticHighlight = {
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

export const cosmeticHero = {
  eyebrow: "Cosmetic & Laser · Bangalore",
  h1: "Cosmetic & Laser Dentistry",
  tagline: "Brighter Smiles. Gentle Precision.",
  subheading:
    "Enhance tooth shade, shape, and gum harmony with personalised aesthetic treatments and modern laser-assisted care at iLUMNA Dental.",
  cta: "Book a Smile Consultation",
  stats: [
    { label: "Treatments", value: "Whitening · Veneers · Laser" },
    { label: "Approach", value: "Minimally Invasive Care" },
    { label: "Design", value: "Custom Shade & Symmetry" },
  ],
} as const;

export const cosmeticDescription = {
  eyebrow: "Aesthetic Smile Design",
  title: "Artistry Meets Gentle Laser Technology",
  subheading:
    "Thoughtfully planned cosmetic enhancements designed to look natural, preserve healthy enamel, and keep every visit comfortable.",
  highlights: [
    {
      id: "brighter-shade",
      label: "Radiant, natural-looking whitening",
      description: "Even shade lifting with enamel care.",
      detail:
        "In-clinic laser-assisted whitening targets deep surface staining efficiently while keeping sensitivity low and results natural.",
      media: {
        src: "/treatment-hover/cosmetic-laser.jpg",
        alt: "Laser-assisted teeth whitening illustration",
        fit: "contain",
      },
    },
    {
      id: "custom-veneers",
      label: "Custom porcelain veneers & bonding",
      description: "Refine chips, gaps, and proportions.",
      detail:
        "Ultra-thin veneers and conservative composite bonding reshape teeth smoothly so your smile feels balanced and genuinely yours.",
      media: {
        src: "/treatment-hover/veneers.jpg",
        alt: "Custom porcelain veneers placement illustration",
        fit: "contain",
      },
    },
    {
      id: "laser-precision",
      label: "Minimally invasive laser precision",
      description: "Gentle soft-tissue sculpting & faster healing.",
      detail:
        "Dental lasers allow precise gum contouring and depigmentation with minimal bleeding, reduced discomfort, and quicker recovery.",
      media: {
        src: "/treatment-hover/dental-implants.jpg",
        alt: "Precision dental light wand gently treating a healthy white tooth",
        fit: "contain",
      },
    },
    {
      id: "digital-preview",
      label: "Personalised digital smile planning",
      description: "Planned around your face and smile line.",
      detail:
        "Before starting any aesthetic treatment, we review shade, proportion, and goals together so there are no surprises.",
      media: {
        src: "/braces/scan.jpg",
        alt: "Dentist showing digital 3D tooth scan during a smile consultation",
        fit: "cover",
      },
    },
  ] as CosmeticHighlight[],
} as const;

export type CosmeticServiceOption = {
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

export const cosmeticServices = {
  eyebrow: "Signature Treatments",
  title: "Cosmetic & Laser Services We Offer",
  subheading:
    "Mix and match conservative aesthetic treatments tailored to your goals — from a quick brightening boost to a complete smile makeover.",
  cta: "Ask About This Treatment",
  options: [
    {
      id: "laser-whitening",
      badge: "Instant Glow",
      title: "Laser Teeth Whitening",
      subtitle: "Noticeably brighter in a single visit",
      description:
        "Professional light-activated whitening gently lifts years of coffee, tea, and lifestyle stains while protecting gums and enamel.",
      features: [
        "Even, multi-shade brightening tailored to your tone",
        "Protective gum barrier for a comfortable visit",
        "Aftercare guidance to keep results radiant longer",
      ],
      bestFor: "Stained, dull teeth & upcoming occasions",
      tone: "sky",
      image: {
        src: "/treatment-hover/cosmetic-laser.jpg",
        alt: "Laser teeth whitening brightening upper teeth",
        fit: "contain",
      },
    },
    {
      id: "veneers-makeover",
      badge: "Smile Design",
      title: "Veneers & Smile Makeovers",
      subtitle: "Custom ceramic laminates & bonding",
      description:
        "Ultra-thin porcelain veneers and aesthetic crowns refine tooth length, close small gaps, and mask stubborn discolouration with lifelike translucency.",
      features: [
        "Shade-matched ceramics for a natural enamel sheen",
        "Conservative preparation preserving tooth structure",
        "Harmonised with your lip line and facial proportions",
      ],
      bestFor: "Chipped, uneven, gapped, or discoloured teeth",
      tone: "teal",
      image: {
        src: "/treatment-hover/veneers.jpg",
        alt: "Custom porcelain veneers placed onto front teeth",
        fit: "contain",
      },
    },
    {
      id: "laser-gum-care",
      badge: "Laser Precision",
      title: "Laser Gum Contouring & Care",
      subtitle: "Balanced gumline with gentle healing",
      description:
        "Soft-tissue laser therapy reshapes uneven or gummy smiles, eases gum inflammation, and treats dark gum pigmentation with remarkable comfort.",
      features: [
        "Minimal bleeding and typically suture-free",
        "Targeted precision that spares surrounding tissue",
        "Smoother, faster recovery than conventional tools",
      ],
      bestFor: "Uneven gumlines, gummy smiles & gum depigmentation",
      tone: "violet",
      image: {
        src: "/treatment-hover/gum-treatment.jpg",
        alt: "Precision dental cleaning and gumline care illustration",
        fit: "contain",
      },
    },
  ] as CosmeticServiceOption[],
} as const;

export type CosmeticProcessStep = {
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

export const cosmeticProcess = {
  sectionLabel: "Smile Makeover Journey",
  h2: "Your Path to a Brighter, Balanced Smile",
  subheading: "Drag to see a real shade and smile transformation, then explore each calm, guided step.",
  showcase: {
    eyebrow: "Before and after",
    title: "See the smile transformation",
    hint: "Drag the slider or tap Before, Compare, and After to preview a brighter, cleaner smile.",
    caption: "Representative before-and-after smile photographs shown with patient consent.",
    beforeAfter: {
      before: "/smile-transform/before.jpg",
      after: "/smile-transform/after.jpg",
      beforeAlt: "Teeth before cosmetic brightening and smile enhancement",
      afterAlt: "Brighter, natural-looking smile after cosmetic treatment",
    },
  },
  steps: [
    {
      step: "01",
      heading: "Smile Consultation",
      description: "Share what you love and what you'd like to refine about your smile.",
      iconSlotId: "step-01-consult",
      preview: {
        src: "/dr-inchara-portrait.jpg",
        alt: "Dr. Inchara Satish at iLUMNA Dental",
        label: "Personalised consultation",
      },
    },
    {
      step: "02",
      heading: "Digital Assessment & Shade Check",
      description: "Capture digital scans and select a natural shade that complements you.",
      iconSlotId: "step-02-scan",
      preview: {
        src: "/braces/scan.jpg",
        alt: "3D digital intraoral scan during smile design planning",
        label: "Digital scan & shade mapping",
      },
    },
    {
      step: "03",
      heading: "Tailored Aesthetic Plan",
      description: "Review whitening, veneers, bonding, or laser gum options before we begin.",
      iconSlotId: "step-03-plan",
      preview: {
        src: "/about-home-operatory.jpg",
        alt: "Modern dental operatory displaying imaging for treatment planning",
        label: "Custom smile blueprint",
      },
    },
    {
      step: "04",
      heading: "Gentle Treatment Visit",
      description: "Experience calm, minimally invasive cosmetic or laser-assisted care.",
      iconSlotId: "step-04-treat",
      preview: {
        src: "/patient-trust-hero.jpg",
        alt: "Gentle clinical dental treatment at iLUMNA Dental",
        label: "Comfort-first laser & cosmetic care",
      },
    },
    {
      step: "05",
      heading: "Reveal & Smile Maintenance",
      description: "Enjoy your renewed smile with easy tips to keep it bright and healthy.",
      iconSlotId: "step-05-reveal",
      preview: {
        src: "/smile-transform/after.jpg",
        alt: "Natural radiant smile after cosmetic dentistry",
        label: "Radiant lasting results",
      },
    },
  ] as CosmeticProcessStep[],
} as const;

export const cosmeticComparison = {
  h2: "Laser-Assisted vs Traditional Cosmetic Care",
  subheading:
    "See how modern dental laser technology elevates precision, comfort, and recovery compared to conventional tools.",
  columns: {
    laser: "Laser-Assisted Care",
    traditional: "Conventional Tools",
  },
  rows: [
    {
      laser: "Gentle light energy with minimal vibration or noise",
      traditional: "Relies on blades or rotary instruments",
    },
    {
      laser: "Pinpoint soft-tissue precision with minimal bleeding",
      traditional: "May require stitches for gum reshaping",
    },
    {
      laser: "Faster, calmer healing with less post-visit swelling",
      traditional: "Longer recovery window after gum procedures",
    },
    {
      laser: "Enhanced whitening activation for even brightness",
      traditional: "Standard chemical-only brightening approach",
    },
  ],
  closingHeading: "Ready to Discover What Cosmetic & Laser Care Can Do for Your Smile?",
  cta: "Book Your Smile Consultation",
  split: {
    headline: {
      left: "Laser Care",
      centerLead: "Which is",
      vs: "VS",
      centerTail: "for You?",
      right: "Traditional",
    },
    sidePills: {
      laser: "Laser-Assisted",
      traditional: "Conventional",
    },
    footerTagline: "Brighter shade. Gentler touch. Confident smile.",
  },
  media: {
    laser: {
      src: "/treatment-hover/cosmetic-laser.jpg",
      alt: "Modern laser-assisted cosmetic dentistry illustration",
    },
    traditional: {
      src: "/treatment-hover/gum-treatment.jpg",
      alt: "Conventional dental cleaning and soft-tissue care illustration",
    },
  },
} as const;

export const cosmeticReviews = {
  eyebrow: "Patient Reviews & Testimonials",
  title: "Smiles & Stories from Our Patients",
  photos: [
    {
      id: "smile-after",
      src: "/smile-transform/after.jpg",
      title: "Natural radiant results",
      alt: "Bright natural smile after cosmetic treatment",
    },
    {
      id: "dr-inchara",
      src: "/dr-inchara-portrait.jpg",
      title: "Dr. Inchara Satish · iLUMNA Dental",
      alt: "Dr. Inchara Satish at iLUMNA Dental",
    },
    {
      id: "digital-scan",
      src: "/braces/scan.jpg",
      title: "Digital smile assessment",
      alt: "Digital 3D smile scan consultation",
    },
  ],
  reviews: testimonials.map((item) => ({
    id: item.id,
    quote: item.quote,
    author: item.author,
    treatment: item.treatment ?? "iLUMNA Dental",
    rating: item.rating ?? 5,
    postedAgo: item.postedAgo ?? "",
  })),
  cta: "Read More on Google",
} as const;

export const cosmeticFinalCta = {
  heading: "Ready to Brighten & Refresh Your Smile?",
  description:
    "Book your personalised Cosmetic & Laser Dentistry consultation at iLUMNA Dental, Bangalore.",
  cta: "Book Your Smile Consultation",
  phoneLabel: "+91 74114 11069",
} as const;

export const cosmeticMediaAssets = {
  hero: {
    src: "/treatment-hover/cosmetic-laser.jpg",
    alt: "Cosmetic and laser teeth whitening illustration",
  },
} as const;
