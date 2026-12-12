import type { DentalIconName } from "./treatments";

/**
 * Core treatments from Dr. Shikhar's Dec 9 spec: the six home-page cards and the five procedure modules on
 * /treatments. Visit counts and recovery windows are typical ranges for standard cases, written to help
 * out-of-town and NRI patients plan; every module says the exact plan follows an examination.
 */

export type CoreModule = {
  /** anchor on /treatments */
  id: string;
  title: string;
  /** short label for the anchor pills */
  pill: string;
  icon: DentalIconName;
  /** detail page for the full speciality */
  detailHref: string;
  intro: string;
  indications: string[];
  procedure: string[];
  visits: { label: string; value: string }[];
  /** row key in the NRI cost calculator */
  priceKey?: string;
};

export const coreModules: CoreModule[] = [
  {
    id: "dental-implants",
    title: "Guided Dental Implants",
    pill: "Dental Implants",
    icon: "implant",
    detailHref: "/dental-implants",
    intro:
      "A dental implant replaces the root of a missing tooth with a small titanium post, which then carries a natural-looking crown. Placement is planned in advance from your X-rays and scans, using a surgical guide where it helps.",
    indications: [
      "One or more missing teeth, at the front or the back",
      "A loose or uncomfortable denture that needs more support",
      "A tooth that cannot be saved and will be removed",
      "Gaps that you would rather not fill by trimming the neighbouring teeth for a bridge",
    ],
    procedure: [
      "Examination, X-rays and scans to check the bone and gums",
      "Digital planning of the implant position, with a 3D-printed surgical guide where it suits the case",
      "Implant placement under local anaesthesia",
      "A healing period while the implant joins with the bone",
      "The final crown, bridge or denture is fitted and the bite fine-tuned",
    ],
    visits: [
      { label: "Typical visits", value: "2 to 4" },
      { label: "Time in the chair", value: "About 1 hour per implant" },
      { label: "Healing before the final crown", value: "Usually 3 to 6 months" },
      { label: "For NRI patients", value: "Usually two trips, or one longer stay when immediate loading suits the case" },
    ],
    priceKey: "implant",
  },
  {
    id: "root-canal-treatment",
    title: "Single-Sitting Root Canal Treatment",
    pill: "Root Canal (RCT)",
    icon: "rootcanal",
    detailHref: "/treatments/root-canal-treatment",
    intro:
      "Root canal treatment removes infected or inflamed nerve tissue from inside a tooth, then cleans and seals it so you can keep your natural tooth. Many cases can be completed in a single sitting with rotary instruments and an apex locator.",
    indications: [
      "Lingering pain with hot or cold, or pain that wakes you at night",
      "A deep cavity or crack that has reached the nerve",
      "Swelling, a gum boil or tenderness when biting",
      "A tooth that has darkened after an injury",
    ],
    procedure: [
      "Digital X-ray and examination to confirm the diagnosis",
      "Local anaesthesia so the tooth is fully numb",
      "Cleaning, shaping and disinfecting each canal",
      "Sealing the canals and rebuilding the tooth, with a crown where it is needed",
    ],
    visits: [
      { label: "Typical visits", value: "1, sometimes 2 for infected teeth" },
      { label: "Time in the chair", value: "About 45 to 90 minutes" },
      { label: "Recovery", value: "Mild tenderness for a day or two" },
      { label: "For NRI patients", value: "Fits easily into a short trip, crown included" },
    ],
    priceKey: "rct",
  },
  {
    id: "zirconia-crowns",
    title: "Metal-Free Zirconia Crowns",
    pill: "Crowns & Bridges",
    icon: "prostho",
    detailHref: "/treatments/prosthodontics",
    intro:
      "A crown is a cap that covers and protects a weakened tooth. Zirconia and ceramic crowns are metal-free, strong enough for back teeth and shade-matched to your smile. Bridges use crowns on neighbouring teeth to replace a missing one.",
    indications: [
      "After root canal treatment, to protect the tooth",
      "A cracked, worn or heavily filled tooth",
      "Replacing old metal or discoloured crowns",
      "Replacing a missing tooth with a bridge",
    ],
    procedure: [
      "Examination and choice of crown material and shade",
      "Gentle shaping of the tooth and a precise impression or scan",
      "A temporary crown while the final one is made",
      "Fitting, bite check and polishing",
    ],
    visits: [
      { label: "Typical visits", value: "2" },
      { label: "Gap between visits", value: "About 3 to 7 days" },
      { label: "Recovery", value: "None needed; eat normally once fitted" },
      { label: "For NRI patients", value: "Plan for about a week between the first and last visit" },
    ],
    priceKey: "crown",
  },
  {
    id: "wisdom-tooth-extraction",
    title: "Surgical Wisdom Tooth Extractions",
    pill: "Extractions",
    icon: "surgery",
    detailHref: "/treatments/oral-surgery",
    intro:
      "Wisdom teeth that are stuck under the gum or growing at an angle can cause pain, swelling and decay in the tooth next to them. They are removed under local anaesthesia with careful, controlled technique.",
    indications: [
      "Pain or swelling around a back tooth",
      "A wisdom tooth that is partly through the gum and keeps getting infected",
      "Decay in the wisdom tooth or the tooth in front of it",
      "Crowding, or advice from your orthodontist",
    ],
    procedure: [
      "X-ray to see the position of the tooth and the nerve nearby",
      "Local anaesthesia so the area is fully numb",
      "Removal of the tooth, sometimes in sections to protect the bone",
      "Stitches where needed, written aftercare and a review visit",
    ],
    visits: [
      { label: "Typical visits", value: "1, plus a short review" },
      { label: "Time in the chair", value: "About 30 to 60 minutes" },
      { label: "Recovery", value: "Swelling settles in about 3 to 7 days" },
      { label: "For NRI patients", value: "Best done early in the trip, so the review fits before you fly" },
    ],
    priceKey: "extraction",
  },
  {
    id: "preventive-pediatric",
    title: "Preventive & Pediatric Dentistry",
    pill: "Preventive Care",
    icon: "preventive",
    detailHref: "/treatments/preventive-dentistry",
    intro:
      "Regular check-ups and cleaning catch problems early, when they are simple to fix. For children we keep visits calm and friendly, with sealants and fluoride to protect growing teeth.",
    indications: [
      "A routine six-monthly check-up and cleaning",
      "Bleeding gums, bad breath or tartar build-up",
      "A child's first dental visit, or a child with a cavity",
      "Protecting children's back teeth with sealants",
    ],
    procedure: [
      "Examination of teeth, gums and soft tissues, with X-rays where needed",
      "Scaling and polishing to remove plaque and tartar",
      "Fluoride or pit-and-fissure sealants where they help",
      "Simple home-care advice and a recall date",
    ],
    visits: [
      { label: "Typical visits", value: "1" },
      { label: "Time in the chair", value: "About 30 to 45 minutes" },
      { label: "Recovery", value: "None" },
      { label: "For NRI patients", value: "A good first visit on any trip home" },
    ],
    priceKey: "consult",
  },
];

/** The six home-page cards (Dec 9 spec, Section 1.3). */
export const homeCards: { title: string; summary: string; icon: DentalIconName; href: string }[] = [
  {
    title: "Guided Dental Implants",
    summary: "Fixed, natural-looking teeth on implants placed with digital planning and surgical guides.",
    icon: "implant",
    href: "/treatments#dental-implants",
  },
  {
    title: "Single-Sitting Root Canal Treatment (RCT)",
    summary: "Save a painful tooth, often in one comfortable visit with rotary instruments.",
    icon: "rootcanal",
    href: "/treatments#root-canal-treatment",
  },
  {
    title: "Zirconia & Ceramic Crowns",
    summary: "Strong, metal-free crowns and bridges, shade-matched to your own teeth.",
    icon: "prostho",
    href: "/treatments#zirconia-crowns",
  },
  {
    title: "Wisdom Tooth & Surgical Extractions",
    summary: "Careful removal of impacted or painful teeth under local anaesthesia.",
    icon: "surgery",
    href: "/treatments#wisdom-tooth-extraction",
  },
  {
    title: "Smile Design & Cosmetic Dentistry",
    summary: "Whitening, veneers and smile makeovers planned around your face and your goals.",
    icon: "cosmetic",
    href: "/treatments/cosmetic-dentistry",
  },
  {
    title: "Preventive & Pediatric Care",
    summary: "Check-ups, cleaning and gentle children's dentistry to keep problems away.",
    icon: "preventive",
    href: "/treatments#preventive-pediatric",
  },
];
