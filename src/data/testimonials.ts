export type Testimonial = {
  /** Copied word for word from the review on Google (spelling and punctuation as the patient wrote it). */
  quote: string;
  /** First name and last initial, as shown on the Google review. */
  name: string;
  branch: "Nikol" | "Dhrangadhra";
  /** Only set when the review itself names the treatment. */
  treatment?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** `true` = placeholder copy. The UI labels these "Sample". Real reviews leave it off. */
  sample?: boolean;
};

/**
 * Real Google reviews from the clinic's two Google Business Profiles, read on 2026-12-12.
 * Reviews from people who share the doctor's family name were left out.
 * The first three appear on the home page; all of them appear on /testimonials.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "I had a missing tooth for a long time and finally decided to get a dental implant at Shree Hari Dental Care. From the initial consultation to the final crown placement, the entire process was explained clearly and carried out professionally. The implant procedure was much more comfortable than I expected, and the clinic maintained excellent hygiene throughout. Now my new tooth looks and feels just like a natural one. I can eat comfortably and smile with confidence again. A big thank you to Dr. Shikhar and the entire team for their care, patience, and excellent work. I would highly recommend Shree Hari Dental Care to anyone considering dental implants.",
    name: "Pulkit P.",
    branch: "Nikol",
    treatment: "Dental implant",
    rating: 5,
  },
  {
    quote:
      "Very friendly and professional Dental Care. Dr.Shikhar Selara is very patient-friendly and professional. Great experience... Thank you Dr.Shikhar selara",
    name: "Krupali P.",
    branch: "Dhrangadhra",
    rating: 5,
  },
  {
    quote:
      "Had a root canal done by Dr. Shikhar and honestly couldn’t have asked for a better experience. He was gentle, professional and made the whole thing way less scary than I expected. 100% recommend him!",
    name: "Ruturaj P.",
    branch: "Nikol",
    treatment: "Root canal treatment",
    rating: 5,
  },
  {
    quote:
      "I visited Shree Hari dental clinic for my wisdom tooth extraction. Dr Shikhar explained procedure clearly and ensured I felt no pain. He handle my dental anxiety very well.The clinic was very clean and modern. Highly recommend",
    name: "Hetal P.",
    branch: "Nikol",
    treatment: "Wisdom tooth extraction",
    rating: 5,
  },
  {
    quote:
      "I had a great experience at this dental clinic. Dr shikhar was very knowledgeable and made me feel comfortable throughout the procedure. The clinic is well-equipped and follows proper hygiene. I didn’t feel any pain during treatment, and the results are amazing. I would definitely visit again.",
    name: "Vishwa R.",
    branch: "Nikol",
    rating: 5,
  },
  {
    quote:
      "One of the best dental clinics with advanced technology and modern equipment. The doctor is highly skilled, professional, and friendly. Excellent treatment, proper guidance, and a comfortable experience. Highly recommended for quality dental care!",
    name: "Prashil V.",
    branch: "Nikol",
    rating: 5,
  },
];

/** Themes that come up again and again in the Google reviews above. */
export const googleThemes = ["Gentle dentist", "Painless treatment", "Explains every step", "Clean, modern clinic"];
