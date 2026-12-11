import { CountUp } from "@/components/home/patient-counter";
import { branches } from "@/data/branches";
import { site } from "@/data/site";

const cities = new Set(branches.map((b) => b.city)).size;

/** Second screen of the home page: the running patient count (agreed with the client on the Dec 5 call). */
export function PatientsCounter() {
  return (
    <section className="pb-10 sm:pb-14" aria-labelledby="patients-heading">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-white px-6 py-8 text-center sm:px-10 sm:py-10">
          <span className="glow absolute -right-24 -top-28 -z-10 size-72 [--glow:rgb(236_205_150/0.45)]" aria-hidden="true" />
          <p className="font-display text-[clamp(3rem,2rem+4.5vw,5.25rem)] leading-none tracking-[-0.03em] text-primary-900">
            <CountUp target={site.patientsTreated} />
          </p>
          <h2 id="patients-heading" className="mt-3 text-lg font-bold text-ink-soft sm:text-xl">
            Patients treated across our {cities} cities
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[0.98rem] leading-relaxed text-muted">
            Families from Ahmedabad, Dhrangadhra and beyond trust us with their smiles.
          </p>
        </div>
      </div>
    </section>
  );
}
