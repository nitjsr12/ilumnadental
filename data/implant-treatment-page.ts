import { TREATMENT_SLUGS } from "@/data/treatment-slugs";
import { testimonials } from "@/data/testimonials";

export const IMPLANT_TREATMENT_SLUG = TREATMENT_SLUGS.implants;

export const implantPageMeta = {
  title: "Dental Implants in Bangalore – Restore Your Smile with Precision",
  description:
    "Natural-looking dental implants and personalised restoration led by Dr. Inchara Satish at iLUMNA Dental, Bangalore. Book a consultation.",
} as const;

export type ImplantHighlight = {
  id: string;
  label: string;
  description: string;
  detail: string;
  media: {
    src: string;
    alt: string;
    label: string;
    kind: "image" | "gif";
    fit?: "cover" | "contain";
  };
};

export const implantsHero = {
  eyebrow: "Implant Dentistry · Bangalore",
  h1: "Dental Implants in Bangalore",
  tagline: "Permanent Teeth. Natural Confidence.",
  subheading:
    "Replace missing teeth with precise, natural-looking implants and personalised restoration led by Dr. Inchara Satish (Implantologist) at iLUMNA Dental.",
  cta: "Book a Consultation",
  stats: [
    { label: "Lead Specialist", value: "Dr. Inchara Satish" },
    { label: "Solutions", value: "Single · Bridge · Full Arch" },
    { label: "Planning", value: "Digital X-Ray & 3D Scan" },
  ],
} as const;

export const implantsDescription = {
  eyebrow: "Advanced Implant Care",
  title: "Built to Look, Feel & Function Like Natural Teeth",
  subheading:
    "From digital planning to final crown placement, every step is designed for comfort, precision, and long-term confidence.",
  highlights: [
    {
      id: "natural-look",
      label: "Natural-looking crowns & smile",
      description: "Shade-matched for seamless harmony.",
      detail:
        "Custom ceramic crowns are carefully shaped and shade-matched to blend invisibly with your natural teeth.",
      media: {
        src: "/smile-transform/after.jpg",
        alt: "Natural-looking restored smile after dental treatment",
        label: "Natural finish",
        kind: "image",
      },
    },
    {
      id: "digital-planning",
      label: "Digital planning & precision",
      description: "Detailed imaging before placement.",
      detail:
        "Panoramic digital X-rays and intraoral scans help map bone quality and exact implant position before your procedure begins.",
      media: {
        src: "/about-home-operatory.jpg",
        alt: "Modern dental operatory displaying panoramic dental X-ray for implant planning",
        label: "Digital planning",
        kind: "image",
      },
    },
    {
      id: "bone-protection",
      label: "Protects bone & neighbouring teeth",
      description: "No grinding of healthy adjacent teeth.",
      detail:
        "Unlike traditional bridges, an implant replaces the tooth root directly — helping preserve jawbone structure while keeping adjacent teeth untouched.",
      media: {
        src: "/clinic-care-illustration.jpg",
        alt: "Dental implant crown and tooth model illustrating root-level replacement",
        label: "Bone support",
        kind: "image",
      },
    },
    {
      id: "long-term-strength",
      label: "Stable chewing & lasting comfort",
      description: "Fixed support for everyday meals.",
      detail:
        "Because implants integrate firmly with your jawbone, they feel steady when you bite, chew, and speak — without slipping or adhesives.",
      media: {
        src: "/treatment-hover/dentures-crowns.jpg",
        alt: "Illustration of single implant crown, implant-supported bridge, and full-arch restoration",
        label: "Lasting stability",
        kind: "image",
        fit: "contain",
      },
    },
  ] as ImplantHighlight[],
} as const;

export type ImplantTypeOption = {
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

export const implantsTypes = {
  eyebrow: "Implant Solutions",
  title: "Types of Dental Implant Restorations",
  subheading:
    "Whether you are missing a single tooth, several teeth, or a full arch, we tailor an implant plan around your bone health and smile goals.",
  cta: "Ask About This Option",
  options: [
    {
      id: "single",
      badge: "Most Common",
      title: "Single-Tooth Implant",
      subtitle: "One implant · one custom crown",
      description:
        "The gold-standard replacement for a single missing tooth. A biocompatible titanium root supports a custom-crafted crown without affecting nearby healthy teeth.",
      features: [
        "Preserves adjacent natural teeth intact",
        "Natural emergence profile at the gumline",
        "Designed for easy daily brushing and flossing",
      ],
      bestFor: "One missing or non-restorable tooth",
      tone: "sky",
      image: {
        src: "/treatments/implant-procedure.gif",
        alt: "Animated view of a single dental implant with crown placement",
        fit: "contain",
      },
    },
    {
      id: "bridge",
      badge: "Multiple Teeth",
      title: "Implant-Supported Bridge",
      subtitle: "Fixed span across missing teeth",
      description:
        "When two or more neighbouring teeth are missing, strategically placed implants anchor a solid fixed bridge — restoring chewing power without removable partials.",
      features: [
        "No metal clasps or removable partial plates",
        "Distributes chewing forces evenly across implants",
        "Custom shade-matched multi-unit ceramic bridge",
      ],
      bestFor: "Replacing several missing teeth in a row",
      tone: "teal",
      image: {
        src: "/treatment-hover/dentures-crowns.jpg",
        alt: "Illustration of an implant-supported dental bridge and crown",
        fit: "contain",
      },
    },
    {
      id: "full-arch",
      badge: "Complete Restoration",
      title: "Full-Arch Implants",
      subtitle: "Stable full-mouth smile support",
      description:
        "For patients missing most or all teeth in an arch, implant-retained restorations provide firm, natural comfort compared to loose conventional dentures.",
      features: [
        "Dramatically improves bite stability and confidence",
        "Eliminates denture slipping and messy adhesives",
        "Personalised aesthetics for natural facial support",
      ],
      bestFor: "Complete upper or lower arch restoration",
      tone: "violet",
      image: {
        src: "/clinic-care-illustration.jpg",
        alt: "Dental implant model and precision clinical care setup",
        fit: "cover",
      },
    },
  ] as ImplantTypeOption[],
} as const;

export type ImplantProcessStep = {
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

export const implantsProcess = {
  sectionLabel: "Implant Treatment Process",
  h2: "Your Dental Implant Journey",
  subheading: "A calm, carefully planned step-by-step path to restoring your smile.",
  steps: [
    {
      step: "01",
      heading: "Specialist Consultation",
      description: "Meet Dr. Inchara Satish to review your smile goals and health history.",
      iconSlotId: "step-01-consult",
      preview: {
        src: "/dr-inchara-portrait.jpg",
        alt: "Dr. Inchara Satish, Implantologist at iLUMNA Dental",
        label: "Consultation with Dr. Inchara",
      },
    },
    {
      step: "02",
      heading: "Digital X-Ray & 3D Scan",
      description: "Assess jawbone volume, nerve position, and exact implant planning.",
      iconSlotId: "step-02-scan",
      preview: {
        src: "/about-home-operatory.jpg",
        alt: "Dental operatory screen displaying panoramic X-ray imaging",
        label: "Digital imaging & bone check",
      },
    },
    {
      step: "03",
      heading: "Gentle Implant Placement",
      description: "Precision placement performed under comfortable local anaesthesia.",
      iconSlotId: "step-03-place",
      preview: {
        src: "/patient-trust-hero.jpg",
        alt: "Precision clinical dental procedure at iLUMNA Dental",
        label: "Precision clinical care",
      },
    },
    {
      step: "04",
      heading: "Healing & Integration",
      description: "The implant bonds naturally with the jawbone for firm support.",
      iconSlotId: "step-04-heal",
      preview: {
        src: "/clinic-care-illustration.jpg",
        alt: "Dental implant fixture integrating smoothly with healthy bone structure",
        label: "Natural integration phase",
      },
    },
    {
      step: "05",
      heading: "Final Crown & Smile",
      description: "Your custom tooth-coloured crown is fitted for lasting comfort.",
      iconSlotId: "step-05-crown",
      preview: {
        src: "/smile-transform/after.jpg",
        alt: "Finished natural-looking smile restoration",
        label: "Custom crown restoration",
      },
    },
  ] as ImplantProcessStep[],
} as const;

export const implantsComparison = {
  h2: "Dental Implants vs Bridges & Dentures",
  subheading:
    "Understand why dental implants are widely considered the most natural, long-term tooth replacement option.",
  columns: {
    implants: "Dental Implants",
    traditional: "Bridges / Dentures",
  },
  rows: [
    {
      implants: "Replaces the tooth root for natural jawbone support",
      traditional: "Sits above the gumline without stimulating bone",
    },
    {
      implants: "Leaves neighbouring healthy teeth completely untouched",
      traditional: "Bridges often require reshaping adjacent teeth",
    },
    {
      implants: "Fixed stability — eat and speak with zero slipping",
      traditional: "Removable dentures may shift or need adhesives",
    },
    {
      implants: "Built for long-term durability with regular oral care",
      traditional: "Typically require periodic relining or replacement",
    },
  ],
  closingHeading: "Not Sure Which Tooth Replacement Option Suits You Best?",
  cta: "Talk to Our Implantologist",
  split: {
    headline: {
      left: "Implants",
      centerLead: "Which is",
      vs: "VS",
      centerTail: "for You?",
      right: "Traditional",
    },
    sidePills: {
      implants: "Implants",
      traditional: "Bridges / Dentures",
    },
    footerTagline: "Strong roots. Natural smiles. Lasting confidence.",
  },
  media: {
    implants: {
      src: "/clinic-care-illustration.jpg",
      alt: "Dental implant crown and tooth model",
      label: "Dental implant restoration",
    },
    traditional: {
      src: "/treatment-hover/dentures-crowns.jpg",
      alt: "Traditional dental bridge and removable denture options",
      label: "Bridges and dentures",
    },
  },
} as const;

export const implantsReviews = {
  eyebrow: "Patient Reviews & Testimonials",
  title: "Trusted Care from Our Patients",
  photos: [
    {
      id: "dr-inchara",
      src: "/dr-inchara-portrait.jpg",
      title: "Dr. Inchara Satish · Implantologist",
      alt: "Dr. Inchara Satish, Implantologist at iLUMNA Dental",
    },
    {
      id: "operatory",
      src: "/about-home-operatory.jpg",
      title: "Digital X-ray & planning suite",
      alt: "Modern operatory with panoramic dental X-ray display",
    },
    {
      id: "precision-care",
      src: "/braces/scan.jpg",
      title: "Calm 3D digital assessment",
      alt: "Digital intraoral scan during dental consultation",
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

export const implantsFinalCta = {
  heading: "Ready to Restore Your Smile with Dental Implants?",
  description:
    "Schedule your implant consultation with Dr. Inchara Satish at iLUMNA Dental, Bangalore.",
  cta: "Book Your Consultation",
  phoneLabel: "+91 74114 11069",
} as const;

export const implantsMediaAssets = {
  hero: {
    src: "/treatments/implant-procedure.gif",
    alt: "Dental implant placement procedure animation",
    label: "Implant procedure animation",
  },
} as const;

/** Kept for backward compatibility if referenced elsewhere */
export const implantPremiumContent = {
  hero: {
    eyebrow: implantsHero.eyebrow,
    h1: implantsHero.h1,
    subheading: implantsHero.subheading,
    cta: implantsHero.cta,
    media: {
      src: implantsMediaAssets.hero.src,
      kind: "gif" as const,
      alt: implantsMediaAssets.hero.alt,
      label: implantsMediaAssets.hero.label,
      poster: "/about-home-operatory.jpg",
    },
  },
  intro: {
    title: implantsDescription.title,
    description: implantsDescription.subheading,
  },
  benefits: implantsDescription.highlights.map((h) => h.label),
  clinicalGallery: {
    title: "Clinical photographs",
    description: "Inside iLUMNA Advanced Dental Centre.",
    items: [
      {
        id: "implant-01",
        src: "/dr-inchara-portrait.jpg",
        label: "Dr. Inchara Satish · Implantologist",
        alt: "Dr. Inchara Satish",
      },
      {
        id: "implant-02",
        src: "/about-home-operatory.jpg",
        label: "Digital imaging suite",
        alt: "Dental operatory with X-ray",
      },
    ],
  },
  reviews: {
    title: implantsReviews.title,
    subtitle: "Feedback from patients who trust iLUMNA for restorative care.",
    testimonialIds: ["tharini-valavan", "athmakuru-rohith", "abhishek-gowda"],
    image: {
      src: "/dr-inchara-portrait.jpg",
      alt: "Dr. Inchara Satish at iLUMNA Dental",
    },
  },
  finalCta: {
    heading: implantsFinalCta.heading,
    cta: implantsFinalCta.cta,
  },
} as const;
