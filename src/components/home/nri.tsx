import { Calculator, Globe } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

/** NRI banner (Dec 9 spec, Section 1.4): navy card with a gold accent and two buttons. */
export function NriSection() {
  return (
    <section className="defer-render pb-16 sm:pb-24" aria-labelledby="nri-heading">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2rem] border-l-[6px] border-gold bg-navy px-6 py-10 text-white sm:px-12 sm:py-14">
          <span className="glow absolute -right-32 -top-40 -z-10 size-[30rem] [--glow:rgb(197_160_89/0.2)]" aria-hidden="true" />
          <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-gold">
            <Globe className="size-4" aria-hidden="true" /> NRI &amp; international patients
          </p>
          <h2 id="nri-heading" className="font-display mt-4 max-w-3xl text-[clamp(1.8rem,1.3rem+2.2vw,2.9rem)] leading-[1.12] tracking-[-0.03em]">
            Visiting India? Plan Your Dental Implants &amp; Smile Care Around Your Trip
          </h2>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-primary-100 sm:text-lg">
            International patients from the US, UK, Canada, Australia, and the Middle East can typically save{" "}
            <strong className="font-bold text-gold">about 88% to 95%</strong> on dental implants and full-mouth rehabilitation with pre-planned itineraries.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row [&>*]:max-sm:w-full">
            <ButtonLink href="/nri-dental-care#cost-calculator" size="lg">
              <Calculator className="size-5" aria-hidden="true" /> Estimate Your NRI Savings
            </ButtonLink>
            <ButtonLink href="/nri-dental-care" variant="outline-light" size="lg">
              View NRI Program
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
