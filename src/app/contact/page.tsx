import type { Metadata } from "next";
import { Clock, Phone } from "lucide-react";
import { BranchCard } from "@/components/branches/branch-card";
import { QuickBookingForm } from "@/components/forms/quick-booking-form";
import { InstagramIcon } from "@/components/icons/brand-icons";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { HoursLines } from "@/components/ui/hours";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { branches } from "@/data/branches";
import { site } from "@/data/site";
import { absoluteUrl, telUrl } from "@/lib/contact";
import { dentistJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Clinic Locations | Shree Hari Dental Care",
  absoluteTitle: true,
  description:
    "Schedule an appointment at Shree Hari Dental Care in Ahmedabad or Dhrangadhra. View clinic addresses, hours, phone numbers, and directions.",
  path: "/contact",
  keywords: ["dentist in Nikol Ahmedabad", "dentist in Dhrangadhra", "book dental appointment Ahmedabad"],
});

export default function ContactPage() {
  return (
    <>
      {/* 6.1 Appointment request */}
      <section id="book" className="relative isolate overflow-hidden scroll-mt-24" aria-labelledby="book-heading">
        <div className="bg-hero-glow absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-page pb-14 pt-6 sm:pb-20 sm:pt-10">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-14">
            <div>
              <p className="eyebrow">Appointments</p>
              <h1 id="book-heading" className="font-display mt-4 text-[clamp(2.3rem,1.5rem+3.2vw,3.9rem)] leading-[1.08] tracking-[-0.035em] text-primary-900">
                Book an Appointment
              </h1>
              <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-muted sm:text-lg">
                Leave your details and preferred clinic. The team confirms your time on WhatsApp, usually the same working day.
              </p>
              <div className="mt-8 rounded-[1.75rem] border border-line bg-white p-5 shadow-card sm:rounded-[2rem] sm:p-9">
                <QuickBookingForm />
              </div>
            </div>

            <aside className="grid content-start gap-5 lg:pt-28" aria-label="Call or visit">
              <div className="rounded-3xl bg-navy p-7 text-primary-100">
                <h2 className="text-lg font-bold text-white">Prefer to call?</h2>
                <ul className="mt-4 grid gap-3">
                  {branches.map((b) => (
                    <li key={b.slug}>
                      <a href={telUrl(b)} className="flex min-h-11 items-center gap-2.5 font-bold text-white hover:underline">
                        <Phone className="size-4 text-gold" aria-hidden="true" /> {b.shortName}: {b.phone.display}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2.5 border-t border-white/15 pt-5 text-sm leading-relaxed">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <HoursLines />
                </p>
              </div>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-3xl border border-line bg-white p-6 transition-shadow hover:shadow-card"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-50 text-navy">
                  <InstagramIcon className="size-6" />
                </span>
                <span>
                  <span className="block font-bold text-primary-900">Follow us on Instagram</span>
                  <span className="block text-muted">@{site.instagram.handle}</span>
                </span>
              </a>
              <p className="rounded-3xl border border-line border-l-4 border-l-accent-600 bg-white p-6 text-[0.98rem] leading-relaxed text-muted">
                <strong className="block text-lg text-primary-900">Dental emergency?</strong>
                Call your nearest clinic during opening hours and tell us it&apos;s urgent.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 6.2 Branch cards */}
      <section id="branches" className="section-y scroll-mt-24 bg-surface" aria-labelledby="branches-heading">
        <div className="container-page">
          <SectionHeading eyebrow="Visit us" title={<span id="branches-heading">Our Clinic Locations</span>} />
          <div className="mt-10 grid gap-5 sm:gap-6 lg:grid-cols-2">
            {branches.map((b, i) => (
              <BranchCard key={b.slug} branch={b} index={i} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          ...branches.map(dentistJsonLd),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: `Contact ${site.name}`,
            url: absoluteUrl("/contact"),
            mainEntity: branches.map((b) => ({ "@id": absoluteUrl(`/branches/${b.slug}#dentist`) })),
          },
        ]}
      />
    </>
  );
}
