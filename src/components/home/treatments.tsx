import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DentalIcon } from "@/components/icons/dental-icons";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeCards } from "@/data/core-treatments";

/** Core treatments grid (Dec 9 spec, Section 1.3): six white cards with navy accents and "Explore Treatment" links. */
export function TreatmentsShowcase() {
  return (
    <section className="section-y" aria-labelledby="treatments-heading">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we treat"
            title={<span id="treatments-heading">Comprehensive Dental Treatments</span>}
            description="Every treatment is planned around you and explained, with a written estimate, before we begin."
          />
          <ButtonLink href="/treatments" variant="outline" className="self-start lg:self-auto">
            All treatments <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {homeCards.map((t) => (
            <li key={t.title}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-line border-t-4 border-t-navy bg-white p-6 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7">
                <span className="grid size-14 place-items-center rounded-2xl bg-primary-50 text-navy">
                  <DentalIcon name={t.icon} size={34} />
                </span>
                <h3 className="mt-5 text-xl font-bold leading-snug text-primary-900">{t.title}</h3>
                <p className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-muted">{t.summary}</p>
                <Link
                  href={t.href}
                  className="mt-5 inline-flex items-center gap-1.5 self-start font-bold text-accent-700 after:absolute after:inset-0 after:content-[''] hover:text-accent-600"
                >
                  Explore Treatment <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  <span className="sr-only">: {t.title}</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
