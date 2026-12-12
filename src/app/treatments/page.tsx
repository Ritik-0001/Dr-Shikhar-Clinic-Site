import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CalendarCheck, Calculator, Check } from "lucide-react";
import { DentalIcon } from "@/components/icons/dental-icons";
import { TreatmentCard } from "@/components/sections/treatment-card";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { coreModules } from "@/data/core-treatments";
import { treatmentHref, treatments } from "@/data/treatments";
import { absoluteUrl } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Dental Treatments | Implants, Root Canal & Crowns – Shree Hari Dental Care",
  absoluteTitle: true,
  description:
    "Explore guided dental implants, painless root canal therapy, zirconia crowns, and surgical extractions at Shree Hari Dental Care.",
  path: "/treatments",
  keywords: ["dental implants Ahmedabad", "root canal treatment Ahmedabad", "zirconia crown Ahmedabad", "wisdom tooth removal Ahmedabad"],
});

const blockTitle = "text-xs font-extrabold uppercase tracking-[0.14em] text-gold-700";

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our treatments"
        title="Dental Treatments & Clinical Procedures"
        description="What each treatment involves, when it is recommended, and how many visits it usually takes, so local and travelling patients can plan ahead."
        breadcrumbs={[{ label: "Treatments" }]}
      />

      {/* 3.1 Anchor bar */}
      <nav aria-label="Jump to a treatment" className="sticky top-16 z-30 border-y border-line bg-white/95 backdrop-blur sm:top-[4.5rem]">
        <ul className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {coreModules.map((m) => (
            <li key={m.id} className="shrink-0">
              <a
                href={`#${m.id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm font-bold text-primary-900 transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                {m.pill}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 3.2 Procedure modules */}
      <div className="section-y pt-10 sm:pt-14">
        <div className="container-page grid gap-8 sm:gap-10">
          {coreModules.map((m) => (
            <section key={m.id} id={m.id} aria-labelledby={`${m.id}-heading`} className="scroll-mt-40 rounded-[2rem] border border-line bg-white p-6 shadow-card sm:p-10">
              <div className="flex flex-wrap items-start gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy text-white [--icon-accent:var(--color-gold)]">
                  <DentalIcon name={m.icon} size={34} />
                </span>
                <div className="min-w-0 flex-1 basis-72">
                  <h2 id={`${m.id}-heading`} className="font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.3rem)] leading-tight text-primary-900">
                    {m.title}
                  </h2>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted">{m.intro}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                <div>
                  <h3 className={blockTitle}>Indications: when it is recommended</h3>
                  <ul className="mt-3 grid gap-2.5">
                    {m.indications.map((x) => (
                      <li key={x} className="flex gap-2.5 text-[0.98rem] leading-snug text-ink-soft">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent-600" aria-hidden="true" /> {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={blockTitle}>Clinical procedure overview</h3>
                  <ol className="mt-3 grid gap-2.5">
                    {m.procedure.map((x, i) => (
                      <li key={x} className="flex gap-2.5 text-[0.98rem] leading-snug text-ink-soft">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-50 text-xs font-extrabold text-navy">{i + 1}</span>
                        {x}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className={blockTitle}>Typical visits &amp; recovery window</h3>
                  <dl className="mt-3 grid gap-2 rounded-2xl bg-surface p-4">
                    {m.visits.map((v) => (
                      <div key={v.label} className="border-b border-line pb-2 last:border-0 last:pb-0">
                        <dt className="text-sm font-semibold text-muted">{v.label}</dt>
                        <dd className="font-bold leading-snug text-primary-900">{v.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-xs text-muted">Typical for standard cases; your exact plan follows an examination.</p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:items-center [&>a]:max-sm:w-full">
                <ButtonLink href="/contact">
                  <CalendarCheck className="size-4" aria-hidden="true" /> Book Consultation
                </ButtonLink>
                <ButtonLink href="/nri-dental-care#cost-calculator" variant="outline">
                  <Calculator className="size-4" aria-hidden="true" /> Check NRI Cost Estimate
                </ButtonLink>
                <Link href={m.detailHref} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-primary-700 hover:text-accent-700 sm:ml-auto">
                  Full details <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Every speciality */}
      <section className="section-y bg-surface" aria-labelledby="all-heading">
        <div className="container-page">
          <SectionHeading eyebrow="Every speciality" title={<span id="all-heading">More treatments at our clinics</span>} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {treatments.map((t, i) => (
              <TreatmentCard key={t.slug} treatment={t} index={i} featured={t.slug === "dental-implants"} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner className="pt-16 sm:pt-24" />
      <JsonLd
        data={coreModules.map((m) => ({
          "@context": "https://schema.org",
          "@type": "MedicalProcedure",
          "@id": absoluteUrl(`/treatments#${m.id}`),
          name: m.title,
          description: m.intro,
          url: absoluteUrl(`/treatments#${m.id}`),
          howPerformed: m.procedure.join(". "),
          bodyLocation: "Mouth and teeth",
          relevantSpecialty: "https://schema.org/Dentistry",
          mainEntityOfPage: absoluteUrl("/treatments"),
          sameAs: absoluteUrl(m.detailHref),
        }))}
      />
    </>
  );
}
