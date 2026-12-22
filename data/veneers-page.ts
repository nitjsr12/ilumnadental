import { TREATMENT_SLUGS } from "@/data/treatment-slugs";
import { testimonials } from "@/data/testimonials";

export const VENEERS_TREATMENT_SLUG = TREATMENT_SLUGS.veneers;

export const veneersPageMeta = {
  title: "Porcelain Veneers & Laminates in Bangalore – Custom Smile Design",
  description:
    "Transform chipped, stained, or uneven teeth with custom ultra-thin porcelain veneers and laminates designed for natural translucency at iLUMNA Dental, Bangalore.",
} as const;

export type VeneersHighlight = {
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

export const veneersHero = {
  eyebrow: "Cosmetic · Smile Design",
  h1: "Porcelain Veneers & Laminates",
  tagline: "Natural Shape. Effortless Radiance.",
  subheading:
    "Custom ultra-thin porcelain veneers crafted to refine tooth shape, close small gaps, and brighten stubborn discolouration while keeping your smile looking genuinely yours.",
  cta: "Book a Smile Consultation",
  stats: [
    { label: "Material", value: "Stain-Resistant Ceramic" },
    { label: "Finish", value: "Natural Enamel Translucency" },
    { label: "Planning", value: "Custom Shade & Symmetry" },
  ],
} as const;

export const veneersDescription = {
  eyebrow: "Bespoke Porcelain Craft",
  title: "Designed Around Your Face, Shade & Smile Line",
  subheading:
    "Modern dental laminates are remarkably thin yet strong — engineered to enhance harmony while preserving healthy enamel wherever possible.",
  highlights: [
    {
      id: "natural-translucency",
      label: "Lifelike enamel translucency",
      description: "Reflects light just like real teeth.",
      detail:
        "High-grade porcelain mimics the subtle lustre and depth of natural enamel — never flat, chalky, or overly opaque.",
      media: {
        src: "/treatment-hover/veneers.jpg",
        alt: "Custom porcelain veneers placed over front teeth",
        fit: "contain",
      },
    },
    {
      id: "stain-resistance",
      label: "Resists everyday stains",
      description: "Keeps its shade through coffee & tea.",
      detail:
        "Unlike natural enamel or resin bonding, glazed ceramic veneers resist discolouration so your smile stays bright year after year.",
      media: {
        src: "/treatment-hover/cosmetic-laser.jpg",
        alt: "Bright natural smile illustration showing clean enamel finish",
        fit: "contain",
      },
    },
    {
      id: "minimal-prep",
      label: "Conservative, tooth-friendly fit",
      description: "Ultra-thin shells bonded gently.",
      detail:
        "Custom laminates are designed to preserve as much healthy natural tooth structure as possible while closing gaps and evening edges.",
      media: {
        src: "/braces/scan.jpg",
        alt: "3D digital intraoral scan during veneer smile planning",
        fit: "cover",
      },
    },
    {
      id: "smile-symmetry",
      label: "Balanced shape & proportion",
      description: "Correct chips, gaps & worn edges.",
      detail:
        "From subtle single-tooth fixes to full smile makeovers, each veneer is shaped to complement your lips, gums, and facial features.",
      media: {
        src: "/smile-transform/after.jpg",
        alt: "Symmetric, bright natural smile after cosmetic veneer care",
        fit: "cover",
      },
    },
  ] as VeneersHighlight[],
} as const;

export type VeneersOption = {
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

export const veneersOptions = {
  eyebrow: "Veneer Solutions",
  title: "Types of Veneers & Smile Laminates",
  subheading:
    "During your consultation, we recommend the ideal ceramic or bonding option based on your enamel health, shade goals, and desired longevity.",
  cta: "Ask About This Option",
  options: [
    {
      id: "porcelain-veneers",
      badge: "Signature Choice",
      title: "Porcelain Veneers",
      subtitle: "Custom lab-crafted ceramic shells",
      description:
        "Hand-layered, ultra-thin porcelain shells bonded securely to the front surface of teeth for exceptional aesthetics, strength, and stain resistance.",
      features: [
        "Natural light reflection & shade stability",
        "Strong, long-lasting ceramic material",
        "Ideal for comprehensive smile makeovers",
      ],
      bestFor: "Discolouration, gaps, chips & full smile refinement",
      tone: "teal",
      image: {
        src: "/treatment-hover/veneers.jpg",
        alt: "Custom porcelain veneers bonded onto front teeth",
        fit: "contain",
      },
    },
    {
      id: "minimal-prep-laminates",
      badge: "Ultra-Thin",
      title: "Minimal-Prep Laminates",
      subtitle: "Enamel-preserving ceramic design",
      description:
        "Designed for teeth that need subtle length, symmetry, or shade improvement with very minimal reshaping of the natural tooth surface.",
      features: [
        "Preserves maximum healthy enamel",
        "Seamless feather-edge blend at the gumline",
        "Custom-matched to surrounding natural teeth",
      ],
      bestFor: "Small gaps, minor spacing & subtle shape tweaks",
      tone: "sky",
      image: {
        src: "/smile-transform/after.jpg",
        alt: "Balanced bright smile with minimal-prep dental laminates",
        fit: "cover",
      },
    },
    {
      id: "composite-bonding",
      badge: "Single-Visit Option",
      title: "Composite Veneers & Bonding",
      subtitle: "Conservative artistic sculpting",
      description:
        "A budget-friendly, single-appointment option using tooth-coloured resin carefully sculpted and polished directly onto the tooth.",
      features: [
        "Often completed in just one visit",
        "Easy to repair or refresh over time",
        "Great for quick fixes on chipped edges",
      ],
      bestFor: "Minor chips, small edge repairs & quick refreshes",
      tone: "violet",
      image: {
        src: "/treatment-hover/dental-implants.jpg",
        alt: "Polished white tooth illustrating refined enamel contour",
        fit: "contain",
      },
    },
  ] as VeneersOption[],
} as const;

export type VeneersProcessStep = {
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

export const veneersProcess = {
  sectionLabel: "Veneers Smile Journey",
  h2: "From Smile Vision to Natural Porcelain",
  subheading: "Drag to compare a real transformation, then follow our calm 5-step veneer process.",
  showcase: {
    eyebrow: "Before and after",
    title: "See the smile transformation",
    hint: "Drag the slider or tap Before, Compare, and After to preview a brighter, balanced smile.",
    caption: "Representative before-and-after smile photographs shown with patient consent.",
    beforeAfter: {
      before: "/smile-transform/before.jpg",
      after: "/smile-transform/after.jpg",
      beforeAlt: "Teeth before cosmetic veneer enhancement",
      afterAlt: "Bright, symmetric smile after custom veneers",
    },
  },
  steps: [
    {
      step: "01",
      heading: "Smile Design Consultation",
      description: "Discuss your goals, tooth shape preferences, and natural shade options.",
      iconSlotId: "step-01-consult",
      preview: {
        src: "/dr-inchara-portrait.jpg",
        alt: "Dr. Inchara Satish at iLUMNA Dental",
        label: "Personalised design session",
      },
    },
    {
      step: "02",
      heading: "Digital Scan & Shade Selection",
      description: "Capture precise 3D records so every laminate fits harmoniously.",
      iconSlotId: "step-02-scan",
      preview: {
        src: "/braces/scan.jpg",
        alt: "3D digital intraoral scan for custom veneers",
        label: "Precision digital mapping",
      },
    },
    {
      step: "03",
      heading: "Gentle Prep & Preview",
      description: "Conservative enamel shaping and comfortable temporary aesthetics if needed.",
      iconSlotId: "step-03-prep",
      preview: {
        src: "/about-home-operatory.jpg",
        alt: "Modern dental operatory prepared for veneer planning",
        label: "Conservative preparation",
      },
    },
    {
      step: "04",
      heading: "Custom Porcelain Crafting",
      description: "Master lab technicians shape and glaze each shell for lifelike lustre.",
      iconSlotId: "step-04-craft",
      preview: {
        src: "/treatment-hover/veneers.jpg",
        alt: "Custom crafted porcelain veneers illustration",
        label: "Artisan ceramic layering",
      },
    },
    {
      step: "05",
      heading: "Precision Bonding & Reveal",
      description: "Your veneers are securely bonded, polished, and bite-checked for comfort.",
      iconSlotId: "step-05-bond",
      preview: {
        src: "/smile-transform/after.jpg",
        alt: "Radiant natural smile after porcelain veneer bonding",
        label: "Final smile reveal",
      },
    },
  ] as VeneersProcessStep[],
} as const;

export const veneersComparison = {
  h2: "Porcelain Veneers vs Composite Bonding",
  subheading:
    "Compare longevity, stain resistance, and natural finish to choose the right smile enhancement for your goals.",
  columns: {
    porcelain: "Porcelain Veneers",
    composite: "Composite Bonding",
  },
  rows: [
    {
      porcelain: "Exceptional translucency & natural ceramic sheen",
      composite: "Good aesthetic look; polishes softly",
    },
    {
      porcelain: "Highly resistant to coffee, tea & lifestyle stains",
      composite: "Can pick up surface staining gradually",
    },
    {
      porcelain: "Built for long-term durability with gentle care",
      composite: "More affordable upfront; easier to touch up",
    },
    {
      porcelain: "Custom lab-crafted across 2–3 calm visits",
      composite: "Often sculpted directly in a single visit",
    },
  ],
  closingHeading: "Not Sure Whether Porcelain Veneers or Bonding Suits Your Smile Best?",
  cta: "Book Your Smile Consultation",
  split: {
    headline: {
      left: "Porcelain",
      centerLead: "Which is",
      vs: "VS",
      centerTail: "for You?",
      right: "Composite",
    },
    sidePills: {
      porcelain: "Porcelain Veneers",
      composite: "Composite Bonding",
    },
    footerTagline: "Natural lustre. Custom shape. Lasting confidence.",
  },
  media: {
    porcelain: {
      src: "/treatment-hover/veneers.jpg",
      alt: "Custom porcelain veneers placed onto teeth",
    },
    composite: {
      src: "/treatment-hover/cosmetic-laser.jpg",
      alt: "Bright natural smile illustration representing cosmetic bonding",
    },
  },
} as const;

export const veneersReviews = {
  eyebrow: "Patient Reviews & Testimonials",
  title: "Smiles Loved by Our Patients",
  photos: [
    {
      id: "veneers-after",
      src: "/smile-transform/after.jpg",
      title: "Natural, radiant smile harmony",
      alt: "Bright balanced smile after cosmetic treatment",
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
      title: "3D digital smile assessment",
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

export const veneersFinalCta = {
  heading: "Ready for Your Custom Smile Transformation?",
  description:
    "Book your Porcelain Veneers & Laminates consultation at iLUMNA Dental, Bangalore.",
  cta: "Book Your Smile Consultation",
  phoneLabel: "+91 74114 11069",
} as const;

export const veneersMediaAssets = {
  hero: {
    src: "/treatment-hover/veneers.jpg",
    alt: "Custom porcelain veneers and laminates illustration",
  },
} as const;
