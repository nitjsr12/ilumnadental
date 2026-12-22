/** Slug preserved for existing routes / nav links */
import { TREATMENT_SLUGS } from "@/data/treatment-slugs";
import { testimonials } from "@/data/testimonials";

export const KIDS_TREATMENT_SLUG = TREATMENT_SLUGS.kids;

export const kidsPageMeta = {
  title: "Kids & Pediatric Dentistry in Bangalore",
  description:
    "Child-friendly dental care designed to keep growing smiles healthy, happy and confident at iLUMNA Dental, Bangalore.",
} as const;

export type KidsHighlight = {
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

export const kidsHero = {
  eyebrow: "Pediatric Dentistry",
  h1: "Kids & Pediatric Dentistry in Bangalore",
  tagline: "Little Smiles. Gentle Care.",
  subheading:
    "Child-friendly dental care designed to keep growing smiles healthy, happy and confident.",
  cta: "Book a Kids' Dental Consultation",
} as const;

export const kidsDescription = {
  eyebrow: "Pediatric care",
  title: "Gentle Dentistry for Growing Smiles",
  subheading:
    "At iLUMNA Dental, we make dental visits comfortable and positive for children through personalised, preventive and gentle care.",
  highlights: [
    {
      id: "friendly",
      label: "Child-friendly dental experience",
      description: "A calm, welcoming visit for little patients.",
      detail:
        "The clinic visit is paced for children, with a friendly introduction so they can feel comfortable in the dental chair.",
      media: {
        src: "/kids/hero.jpg",
        alt: "Illustration of a smiling child in a dental chair with a friendly tooth character",
        label: "Child-friendly visit",
        kind: "image",
        fit: "contain",
      },
    },
    {
      id: "gentle",
      label: "Gentle and compassionate treatment",
      description: "Care that stays calm and considerate.",
      detail:
        "Treatment is explained simply and carried out gently, so children and parents can feel supported throughout the visit.",
      media: {
        src: "/kids/chair.jpg",
        alt: "Illustration of a dentist examining a child in a dental chair",
        label: "Gentle treatment",
        kind: "image",
        fit: "contain",
      },
    },
    {
      id: "assessment",
      label: "Early dental health assessment",
      description: "Check teeth, gums and growth early.",
      detail:
        "An early assessment helps spot concerns sooner and gives parents a clear picture of their child's oral health.",
      media: {
        src: "/kids/clinic.jpg",
        alt: "Dental operatory with an X-ray displayed on the clinic monitor",
        label: "Dental assessment",
        kind: "image",
      },
    },
    {
      id: "development",
      label: "Healthy teeth and jaw development",
      description: "Support growing smiles as they change.",
      detail:
        "Regular care helps monitor how teeth and jaws develop, so habits and alignment can be guided as your child grows.",
      media: {
        src: "/kids/brush.jpg",
        alt: "Illustration of teeth being brushed for healthy oral habits",
        label: "Healthy development",
        kind: "image",
        fit: "contain",
      },
    },
  ] as KidsHighlight[],
} as const;

export type KidsService = {
  id: string;
  heading: string;
  description: string;
};

export const kidsServices = {
  eyebrow: "Pediatric services",
  title: "Our Pediatric Dental Services",
  subheading: "Preventive and gentle care for growing smiles at iLUMNA Dental.",
  items: [
    {
      id: "checkup",
      heading: "Dental Check-ups",
      description: "Early detection and prevention of dental problems.",
    },
    {
      id: "cavity",
      heading: "Cavity Treatment",
      description: "Gentle treatment for decayed teeth.",
    },
    {
      id: "root-canal",
      heading: "Pediatric Root Canal",
      description: "Preserving affected baby teeth whenever possible.",
    },
    {
      id: "fluoride",
      heading: "Fluoride & Sealants",
      description: "Additional protection against tooth decay.",
    },
    {
      id: "injury",
      heading: "Dental Injury Management",
      description: "Care for teeth damaged by falls or accidents.",
    },
    {
      id: "ortho",
      heading: "Early Orthodontic Assessment",
      description: "Monitoring jaw growth and teeth alignment.",
    },
  ] as KidsService[],
} as const;

export type KidsProcessStep = {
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

export const kidsProcess = {
  h2: "Your Child's Dental Journey",
  sectionLabel: "Kids Dental Journey",
  subheading: "How children and parents move through care at iLUMNA Dental.",
  showcase: {
    eyebrow: "Clinical care",
    title: "A closer look at the visit",
    hint: "Choose a photo to preview the clinic, the chair, and the care setting. Illustrations and clinic photographs are shown for this page.",
    caption: "Treatment process illustrations and clinic photographs.",
    featured: {
      src: "/kids/chair.jpg",
      alt: "Illustration of a child receiving a dental examination",
      label: "Child dental visit",
    },
    placeholders: [
      {
        id: "consult-slot",
        src: "/kids/chair.jpg",
        label: "Dental chair",
        alt: "Illustration of a child in the dental chair",
      },
      {
        id: "clinic-slot",
        src: "/kids/clinic.jpg",
        label: "Clinic setting",
        alt: "Dental clinic operatory at iLUMNA Dental",
      },
      {
        id: "care-slot",
        src: "/kids/care.jpg",
        label: "Clinical exam",
        alt: "Clinical dental examination with a mouth mirror",
      },
    ],
  },
  steps: [
    {
      step: "01",
      heading: "First Consultation",
      description: "A friendly introduction to the dental clinic.",
      iconSlotId: "step-01-consult",
      hoverPreview: {
        src: "/kids/hero.jpg",
        alt: "Illustration of a smiling child ready for a dental visit",
        label: "First consultation",
      },
    },
    {
      step: "02",
      heading: "Dental Assessment",
      description: "Evaluation of teeth, gums and jaw development.",
      iconSlotId: "step-02-assess",
      hoverPreview: {
        src: "/kids/clinic.jpg",
        alt: "Dental operatory used for assessment",
        label: "Dental assessment",
      },
    },
    {
      step: "03",
      heading: "Parent & Child Education",
      description: "Building healthy brushing and eating habits.",
      iconSlotId: "step-03-educate",
      hoverPreview: {
        src: "/kids/brush.jpg",
        alt: "Illustration of brushing teeth for healthy habits",
        label: "Parent and child education",
      },
    },
    {
      step: "04",
      heading: "Gentle Treatment",
      description: "Personalised, age-appropriate dental care.",
      iconSlotId: "step-04-treat",
      hoverPreview: {
        src: "/kids/chair.jpg",
        alt: "Illustration of gentle dental treatment for a child",
        label: "Gentle treatment",
      },
    },
    {
      step: "05",
      heading: "Follow-up Visits",
      description: "Monitoring growth and maintaining healthy smiles.",
      iconSlotId: "step-05-follow",
      hoverPreview: {
        src: "/kids/care.jpg",
        alt: "Clinical dental examination during a follow-up visit",
        label: "Follow-up visit",
      },
    },
  ] as KidsProcessStep[],
} as const;

export type KidsVisitReason = {
  id: string;
  label: string;
};

export const kidsVisitReasons = {
  eyebrow: "When to visit",
  title: "When Should Your Child Visit a Dentist?",
  subheading: "Book a visit if you notice any of these signs, or for a first check-up.",
  items: [
    { id: "first-tooth", label: "First tooth or by one year of age" },
    { id: "toothache", label: "Toothache or sensitivity" },
    { id: "cavities", label: "Visible cavities" },
    { id: "breathing", label: "Mouth breathing or snoring" },
    { id: "crowded", label: "Crowded or misaligned teeth" },
    { id: "injuries", label: "Dental injuries" },
  ] as KidsVisitReason[],
} as const;

export const kidsGoogleReview = {
  eyebrow: "Patient Reviews & Testimonials",
  title: "Real Experiences from Our Patients",
  photos: [
    {
      id: "kids-chair",
      src: "/kids/chair.jpg",
      title: "Child-friendly care",
      alt: "Illustration of a child receiving dental care",
    },
    {
      id: "clinic",
      src: "/kids/clinic.jpg",
      title: "Clinic setting",
      alt: "Dental clinic operatory at iLUMNA Dental",
    },
    {
      id: "care",
      src: "/kids/care.jpg",
      title: "Clinical examination",
      alt: "Clinical dental examination with a mouth mirror",
    },
  ],
  clinicalPhotos: [
    {
      id: "clinic-photo",
      src: "/kids/clinic.jpg",
      alt: "Dental clinic operatory at iLUMNA Dental",
      label: "Clinic operatory",
    },
    {
      id: "exam-photo",
      src: "/kids/care.jpg",
      alt: "Clinical dental examination with a mouth mirror",
      label: "Clinical examination",
    },
    {
      id: "chair-photo",
      src: "/kids/chair.jpg",
      alt: "Illustration of a child in the dental chair",
      label: "Child dental visit",
    },
  ],
  clinicalCaption: "Clinical photographs and illustrations from iLUMNA Dental.",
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

export const kidsFinalCta = {
  heading: "Give Your Child a Healthy Start",
  description: "Schedule your child's dental consultation at iLUMNA Dental, Bangalore.",
  cta: "Book Your Child's Appointment",
  phoneLabel: "+91 74114 11069",
} as const;

export const kidsMediaAssets = {
  hero: {
    src: "/kids/chair.jpg",
    alt: "Illustration of a child receiving gentle dental care",
    label: "Child-friendly dental care animation / video slot",
  },
} as const;
