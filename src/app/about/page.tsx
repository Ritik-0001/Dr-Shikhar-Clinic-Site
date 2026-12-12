import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Check, ClipboardList, FileText, Images, MessageSquareText, ScanLine, ShieldCheck, Waypoints } from "lucide-react";
import { DoctorPortrait } from "@/components/sections/doctor-portrait";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { SectionHeading } from "@/components/ui/section-heading";
import { about, values } from "@/data/content";
import { doctors } from "@/data/doctors";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "About Dr. Shikhar Selara | Shree Hari Dental Care",
  absoluteTitle: true,
  description:
    "Learn about Dr. Shikhar Selara and the clinical philosophy, guided implant technology, and sterilization standards at Shree Hari Dental Care.",
  path: "/about",
  keywords: ["Dr. Shikhar Selara", "dentist in Nikol", "dental implants Ahmedabad", "root canal specialist Ahmedabad"],
});

const focusAreas = [
  { title: "Endodontics", text: "Root canal treatment, often in a single sitting, to save natural teeth." },
  { title: "Surgical extractions", text: "Careful removal of wisdom teeth and teeth that cannot be saved." },
  { title: "Guided implant placement", text: "Implants planned from X-rays and scans, placed with a surgical guide where it helps." },
];

const standards = [
  {
    icon: ShieldCheck,
    title: "Multi-stage instrument sterilization",
    text: "Instruments are cleaned, packed and sterilised in an autoclave, single-use items are used once only, and every surface is disinfected between patients.",
  },
  {
    icon: ScanLine,
    title: "Digital diagnostic workflow",
    text: "Digital X-rays and intraoral photos show exactly what is happening, are kept in your digital record and are shown to you on screen.",
  },
  {
    icon: Waypoints,
    title: "Minimally invasive surgical planning",
    text: "Surgery is planned in advance from your images, so treatment is precise, conserves healthy tissue and heals more comfortably.",
  },
];

const philosophy = [
  { icon: Images, title: "We show you your X-rays", text: "Every finding is shown and explained on your own radiographs and photos." },
  { icon: Waypoints, title: "You see the alternatives", text: "Where there is more than one way to treat a tooth, you hear the options and the trade-offs." },
  { icon: ClipboardList, title: "You know the timeline", text: "How many visits, how long each takes and how long healing needs, before you commit." },
  { icon: FileText, title: "You get a written estimate", text: "A written cost estimate before treatment begins, so there are no surprises on the bill." },
];

export default function AboutPage() {
  const founder = doctors[0];
  return (
    <>
      {/* 2.1 Doctor profile hero */}
      <section className="relative isolate overflow-hidden" aria-label="About Dr. Shikhar Selara">
        <div className="bg-hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-page pb-14 pt-6 sm:pb-20 sm:pt-10">
          <Breadcrumbs items={[{ label: "About" }]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
            <div>
              <p className="eyebrow">About our founder</p>
              <h1 className="font-display mt-4 text-[clamp(2.2rem,1.4rem+3.2vw,3.8rem)] leading-[1.08] tracking-[-0.035em] text-primary-900">
                Ethical, Precision-Driven Dentistry Led by Dr. Shikhar Selara
              </h1>
              <div className="mt-6 grid gap-4 text-[1.05rem] leading-relaxed text-muted sm:text-lg">
                <p>
                  {site.founder.name} is a BDS-qualified dental surgeon and the founder of {site.name}, with clinics in Nikol, Ahmedabad and Dhrangadhra. His
                  clinical focus is on saving natural teeth with root canal treatment, surgical extractions and guided dental implant placement.
                </p>
                <p>
                  Every appointment starts with listening. Patients are shown their own X-rays, told what is urgent and what can wait, and given a written
                  estimate before treatment begins. Visiting consultants join for specialist cases, so complex treatment is still done close to home.
                </p>
              </div>

              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {focusAreas.map((f) => (
                  <li key={f.title} className="rounded-2xl border border-line border-t-[3px] border-t-gold bg-white p-4">
                    <h2 className="font-bold text-primary-900">{f.title}</h2>
                    <p className="mt-1 text-sm leading-snug text-muted">{f.text}</p>
                  </li>
                ))}
              </ul>

              <dl className="mt-7 grid gap-x-8 gap-y-2 text-[0.98rem] sm:grid-cols-2">
                <div className="flex gap-2">
                  <dt className="font-bold text-primary-900">Qualification:</dt>
                  <dd className="text-ink-soft">BDS (Dental Surgeon)</dd>
                </div>
                {site.registration && (
                  <div className="flex gap-2">
                    <dt className="font-bold text-primary-900">Registration:</dt>
                    <dd className="text-ink-soft">{site.registration}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row [&>*]:max-sm:w-full">
                <ButtonLink href="/contact" size="lg">
                  Book an Appointment
                </ButtonLink>
                <ButtonLink href="/doctors" variant="outline" size="lg">
                  Meet our consultants
                </ButtonLink>
              </div>
            </div>
            {founder && (
              <div className="mx-auto w-full max-w-sm lg:max-w-none">
                <DoctorPortrait doctor={founder} priority />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2.2 Clinical standards */}
      <section className="section-y bg-surface" aria-labelledby="standards-heading">
        <div className="container-page">
          <SectionHeading eyebrow="Clinical standards" title={<span id="standards-heading">Hygiene Protocols &amp; Modern Clinical Workflow</span>} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {standards.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl border border-line bg-white p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-navy text-white">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-primary-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/technology" variant="outline" className="mt-8">
            Our technology &amp; sterilization in detail
          </ButtonLink>
        </div>
      </section>

      {/* 2.3 Patient-first philosophy */}
      <section className="section-y" aria-labelledby="philosophy-heading">
        <div className="container-page grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Patient-first philosophy"
            title={<span id="philosophy-heading">Clear Diagnostics &amp; Written Treatment Estimates</span>}
            description="Before any treatment begins, every patient is walked through the radiographic findings, the treatment alternatives, the timeline and a written cost estimate. You decide with all the facts in front of you."
          />
          <ol className="grid gap-4 sm:grid-cols-2">
            {philosophy.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl border border-line bg-white p-6">
                <Icon className="size-7 text-accent-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-primary-900">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision & mission (from the clinic's original brief) */}
      <section className="section-y bg-surface" aria-labelledby="vision-heading">
        <div className="container-page grid gap-5 lg:grid-cols-[1.1fr_.9fr] lg:gap-6">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy p-8 text-white sm:p-12">
            <h2 id="vision-heading" className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold">
              Our vision
            </h2>
            <p className="font-display mt-5 text-[clamp(1.5rem,1.1rem+1.6vw,2.2rem)] font-semibold leading-[1.3] tracking-[-0.02em]">{about.vision}</p>
          </div>
          <div className="rounded-[2rem] border border-line bg-white p-8 sm:p-10">
            <h2 className="eyebrow">Our mission</h2>
            <ul className="mt-6 grid gap-4">
              {about.mission.map((m) => (
                <li key={m} className="flex items-center gap-3.5 text-[1.05rem] font-bold text-ink-soft">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-600 text-white">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-y" aria-labelledby="values">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="Core values" title={<span id="values">What we stand for</span>} />
          <ul className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {values.map(({ title, text, icon: Icon }, i) => (
              <li
                key={title}
                style={{ "--i": i % 4 } as CSSProperties}
                className={cn("reveal flex items-start gap-4 rounded-3xl border border-line bg-white p-5 sm:block sm:p-7", i === 0 && "sm:col-span-2")}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-50 text-navy sm:size-14">
                  <Icon className="size-6 sm:size-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug text-primary-900 sm:mt-6 sm:text-xl">{title}</h3>
                  <p className="mt-1.5 text-[0.98rem] leading-relaxed text-muted sm:mt-2.5">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">
            <MessageSquareText className="mr-1.5 inline size-4 align-[-3px] text-accent-600" aria-hidden="true" />
            {site.name} is a {site.parentCompany} company.
          </p>
        </div>
      </section>

      <CtaBanner className="pt-0" />
    </>
  );
}
