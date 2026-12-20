export type Doctor = {
  slug: string;
  name: string;
  credential: string;
  title: string;
  role: string;
  initials: string;
  /** Public path of a portrait in /public (e.g. "/images/team/dr-shikhar-selara.jpg"). `null` shows a designed monogram. */
  photo: string | null;
  bio: string[];
  principles: { title: string; text: string }[];
  /** Areas this doctor focuses on, shown on the home-page team carousel (e.g. ["Root canal", "Implants"]). */
  specialties?: string[];
};

/**
 * TODO(client): send a portrait photo and any extra credentials / experience the doctor wants shown.
 * More doctors can be added to this array: the Our Doctors page renders one card per entry, and the home page
 * shows a team carousel once there is more than one doctor.
 * TODO(client): Dec 5 call: Dr. Shikhar is sending every consultant's and permanent dentist's name, degree,
 * specialties and photo. Add each one here (photos can also be uploaded in the admin panel, Team group).
 */
export const doctors: Doctor[] = [
  {
    slug: "dr-shikhar-selara",
    name: "Dr. Shikhar Selara",
    credential: "BDS",
    title: "Dental Surgeon",
    role: "Founder, Shree Hari Dental Care",
    initials: "SS",
    // Portrait sent by Dr. Shikhar on WhatsApp (Dec 20), resized and stripped of metadata.
    photo: "/images/team/dr-shikhar-selara.jpg",
    bio: [
      "Dr. Shikhar Selara is a BDS-qualified dental surgeon and the founder of Shree Hari Dental Care. He built the clinic around a simple idea: dental treatment should be ethical, painless and evidence-based, and within reach of every family in Gujarat.",
      "That idea shapes every appointment. Patients are listened to first, shown their diagnosis, and given honest options before any treatment begins. Prevention and patient education come before drills and fillings, because the best outcome is the one you never need a procedure for.",
    ],
    principles: [
      { title: "Ethical, honest treatment planning", text: "Only the treatment you need, explained clearly, never the other way round." },
      { title: "Painless, comfortable care", text: "Gentle technique and modern equipment, with your comfort checked throughout." },
      { title: "Prevention and education first", text: "Helping you understand your mouth so you can keep it healthy." },
      { title: "Strict sterilization, every time", text: "International-standard infection control behind every treatment." },
    ],
  },
  // Visiting consultants: names, degrees and photos sent by Dr. Shikhar on WhatsApp during the Dec 5 call
  // (photo-to-name order confirmed by Ritik on Dec 12).
  {
    slug: "dr-dhruvil-popat",
    name: "Dr. Dhruvil Popat",
    credential: "MDS",
    title: "Prosthodontist",
    role: "Visiting Consultant, Prosthodontics",
    initials: "DP",
    photo: "/images/team/dr-dhruvil-popat.jpg",
    specialties: ["Prosthodontics"],
    bio: ["Dr. Dhruvil Popat is an MDS prosthodontist and a visiting consultant at Shree Hari Dental Care."],
    principles: [],
  },
  {
    slug: "dr-nikunj-acharya",
    name: "Dr. Nikunj Acharya",
    credential: "MDS",
    title: "Prosthodontist",
    role: "Visiting Consultant, Prosthodontics",
    initials: "NA",
    photo: "/images/team/dr-nikunj-acharya.jpg",
    specialties: ["Prosthodontics"],
    bio: ["Dr. Nikunj Acharya is an MDS prosthodontist and a visiting consultant at Shree Hari Dental Care."],
    principles: [],
  },
  {
    slug: "dr-akshay-vaja",
    name: "Dr. Akshay Vaja",
    credential: "MDS",
    title: "Periodontist",
    role: "Visiting Consultant, Periodontics",
    initials: "AV",
    photo: "/images/team/dr-akshay-vaja.jpg",
    specialties: ["Periodontics"],
    bio: ["Dr. Akshay Vaja is an MDS periodontist and a visiting consultant at Shree Hari Dental Care."],
    principles: [],
  },
  {
    slug: "dr-mansi-mankodiya",
    name: "Dr. Mansi Mankodiya",
    credential: "MDS",
    title: "Oral & Maxillofacial Surgeon",
    role: "Visiting Consultant, Oral Surgery",
    initials: "MM",
    photo: "/images/team/dr-mansi-mankodiya.jpg",
    specialties: ["Oral & maxillofacial surgery"],
    bio: ["Dr. Mansi Mankodiya is an MDS oral and maxillofacial surgeon and a visiting consultant at Shree Hari Dental Care."],
    principles: [],
  },
];
