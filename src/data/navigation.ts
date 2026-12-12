import { treatments, treatmentHref } from "./treatments";

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[]; mega?: boolean };

/** Desktop primary navigation (Dec 9 spec): Home | About | Treatments | NRI Dental Care | Blog | Contact. */
export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Dr. Shikhar", href: "/about", description: "Our founder, clinical standards and approach" },
      { label: "Our Doctors", href: "/doctors", description: "Meet the founder and visiting consultants" },
      { label: "Technology & Safety", href: "/technology", description: "Our equipment and sterilization protocol" },
    ],
  },
  { label: "Treatments", href: "/treatments", mega: true },
  { label: "NRI Dental Care", href: "/nri-dental-care" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const treatmentLinks = treatments.map((t) => ({ label: t.title, href: treatmentHref(t), tagline: t.tagline, summary: t.summary, icon: t.icon }));

export const footerNav = {
  clinic: [
    { label: "About Us", href: "/about" },
    { label: "Our Doctors", href: "/doctors" },
    { label: "Technology & Safety", href: "/technology" },
    { label: "Special Programs", href: "/special-programs" },
    { label: "Branch Locator", href: "/branches" },
    { label: "Contact Us", href: "/contact" },
  ],
  patients: [
    { label: "Book an Appointment", href: "/contact" },
    { label: "NRI Dental Care", href: "/nri-dental-care" },
    { label: "NRI Cost Calculator", href: "/nri-dental-care#cost-calculator" },
    { label: "Smile Gallery", href: "/smile-gallery" },
    { label: "Patient Testimonials", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
  ],
};
