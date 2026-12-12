/**
 * Single source of truth for clinic-wide facts.
 * Everything here comes from the client's brief unless a comment says otherwise.
 */

const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const site = {
  name: "Shree Hari Dental Care",
  shortName: "SHDC",
  nameGujarati: "શ્રી હરિ ડેન્ટલ કેર",
  parentCompany: "Shreenath Healthcare Pvt. Ltd.",
  tagline: "Healthy Teeth. Happy Life. Confident You.",
  taglineParts: ["Healthy Teeth.", "Happy Life.", "Confident You."] as const,
  description:
    "Shree Hari Dental Care is a modern multispeciality dental clinic in Nikol, Ahmedabad and Dhrangadhra, Gujarat: ethical, painless, evidence-based dentistry with advanced technology and strict sterilization.",
  url: rawUrl.replace(/\/$/, ""),
  locale: "en_IN",
  founder: { name: "Dr. Shikhar Selara", credential: "BDS, Dental Surgeon", role: "Founder, Shree Hari Dental Care" },

  /**
   * Professional registration shown in the footer and on the About page (Dec 9 spec).
   * TODO(client): Dr. Shikhar to send his dental council registration number. Nothing is shown while this is null.
   */
  registration: null as string | null,

  /**
   * Set to true once Dr. Shikhar has read the built-in articles (he took this on during the Dec 5 call).
   * Articles then show "Clinically reviewed by Dr. Shikhar Selara" and name him as author in their structured data.
   */
  blogReviewedByFounder: false,

  instagram: {
    handle: "shree_hari_dental_care",
    url: "https://www.instagram.com/shree_hari_dental_care/",
  },

  /** TODO(client): no public e-mail address was supplied. Leave `null` to hide e-mail everywhere. */
  email: null as string | null,

  /** Timings from the brief: Mon to Sat, two sessions; Sunday closed. */
  hours: {
    label: "Monday to Saturday",
    sessions: [
      { name: "Morning", from: "09:00", to: "13:00", display: "9:00 AM to 1:00 PM" },
      { name: "Evening", from: "16:00", to: "20:00", display: "4:00 PM to 8:00 PM" },
    ],
    closedLabel: "Sunday",
    /** 0 = Sunday … 6 = Saturday */
    openDays: [1, 2, 3, 4, 5, 6],
    timeZone: "Asia/Kolkata",
  },

  /** Treatment categories + counts used in the trust strip (kept in sync from data files). */
  founded: null as number | null, // TODO(client): add the year the clinic was founded to show "Since …"

  /** Dental chairs across all clinics, shown in the stats strip (agreed on the Oct 27 call). */
  dentalChairs: 4,

  /**
   * Patients treated so far, shown by the home-page counter (Dec 5 call: start at 5,000).
   * TODO(client): Dr. Shikhar to confirm the current figure from the records.
   */
  patientsTreated: 5000,
} as const;

export type Site = typeof site;
