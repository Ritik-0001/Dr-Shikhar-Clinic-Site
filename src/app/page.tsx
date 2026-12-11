import { ClinicGallery } from "@/components/home/clinic-gallery";
import { ClinicsSection } from "@/components/home/clinics";
import { DoctorTeaser } from "@/components/home/doctor";
import { FaqTeaser } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { NriSection } from "@/components/home/nri";
import { PatientsCounter } from "@/components/home/patients";
import { TeamCarousel } from "@/components/home/team";
import { TreatmentsShowcase } from "@/components/home/treatments";
import { WhyUs } from "@/components/home/why-us";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { branches } from "@/data/branches";
import { dentistJsonLd } from "@/lib/seo";

/** Short: the essentials only. Order agreed with the client on the Oct 27 and Dec 5 calls. Everything else lives on its own page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <PatientsCounter />
      <TreatmentsShowcase />
      <ClinicGallery />
      <WhyUs />
      <NriSection />
      <DoctorTeaser />
      <TeamCarousel />
      <TestimonialsSection />
      <ClinicsSection />
      <FaqTeaser />
      <CtaBanner className="pt-16 sm:pt-24" />
      <JsonLd data={branches.map(dentistJsonLd)} />
    </>
  );
}
