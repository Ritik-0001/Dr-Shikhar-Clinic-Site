import type { Metadata } from "next";
import { ClinicGallery } from "@/components/home/clinic-gallery";
import { ClinicsSection } from "@/components/home/clinics";
import { FaqTeaser } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { ClinicalHighlights } from "@/components/home/highlights";
import { NriSection } from "@/components/home/nri";
import { PatientsCounter } from "@/components/home/patients";
import { TeamCarousel } from "@/components/home/team";
import { TreatmentsShowcase } from "@/components/home/treatments";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { branches } from "@/data/branches";
import { dentistJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shree Hari Dental Care | Implants & RCT in Ahmedabad & Dhrangadhra",
  absoluteTitle: true,
  description:
    "Led by Dr. Shikhar Selara. Guided dental implants, single-sitting root canal treatment, crowns & family dentistry in Ahmedabad and Dhrangadhra.",
  path: "/",
  keywords: ["dental implants Ahmedabad", "root canal treatment Ahmedabad", "dentist in Nikol", "dentist in Dhrangadhra", "Dr. Shikhar Selara"],
});

/**
 * Home page, in the order of Dr. Shikhar's Dec 9 spec (hero, highlights strip, treatments, NRI banner, clinics),
 * keeping the patient counter, clinic photos and team carousel agreed on the Dec 5 call.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ClinicalHighlights />
      <TreatmentsShowcase />
      <PatientsCounter />
      <NriSection />
      <ClinicGallery />
      <TeamCarousel />
      <TestimonialsSection />
      <ClinicsSection />
      <FaqTeaser />
      <CtaBanner className="pt-16 sm:pt-24" />
      <JsonLd data={branches.map(dentistJsonLd)} />
    </>
  );
}
