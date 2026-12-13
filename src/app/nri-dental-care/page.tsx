import type { Metadata } from "next";
import { ArrowDown, Crosshair, FileText, MapPin, PlaneLanding } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { CostCalculator } from "@/components/nri/cost-calculator";
import { FaqList } from "@/components/sections/faq-list";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { branches } from "@/data/branches";
import { pricingNote, procedures } from "@/data/nri-pricing";
import { site } from "@/data/site";
import type { Faq } from "@/data/treatments";
import { absoluteUrl, whatsappUrl } from "@/lib/contact";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "NRI Dental Care in Gujarat | Guided Implants & Treatment Cost Calculator",
  absoluteTitle: true,
  description:
    "Traveling to India? Compare dental implant, root canal, and crown costs for NRIs and book a pre-visit consultation at Shree Hari Dental Care.",
  path: "/nri-dental-care",
  keywords: ["NRI dental care Ahmedabad", "dental implants India cost", "dental treatment in India for NRI", "dental tourism Gujarat"],
});

const advantages = [
  {
    icon: Crosshair,
    title: "Computer-Guided Implant Precision",
    text: "Pre-planned 3D surgical guides allow accurate implant placement with minimal soft-tissue trauma and faster recovery.",
  },
  {
    icon: PlaneLanding,
    title: "Trip-Friendly 7-to-14-Day Itineraries",
    text: "Share recent X-rays or scans before flying so appointments are scheduled around your stay in Gujarat.",
  },
  {
    icon: FileText,
    title: "Written Estimates & Insurance Documentation",
    text: "Receive clear pre-visit cost breakdowns plus detailed clinical summaries and implant records for overseas insurance reimbursement.",
  },
  {
    icon: MapPin,
    title: "Accessible Gujarat Locations",
    text: "Convenient access for visitors staying in Ahmedabad or traveling across Saurashtra/Dhrangadhra.",
  },
];

const journey = [
  {
    title: "Pre-Trip Virtual Review",
    text: "Share dental concerns or existing X-rays via WhatsApp for a preliminary timeline and estimate before booking flights.",
  },
  {
    title: "Priority In-Clinic Care",
    text: "Complete diagnostics and scheduled procedures during your stay in Ahmedabad or Dhrangadhra.",
  },
  {
    title: "Post-Return Follow-Up",
    text: "Depart with complete clinical documentation, implant warranty records, and scheduled video check-ins once back abroad.",
  },
];

const nriFaqs: Faq[] = [
  {
    q: "Can I get dental implants done in one trip, or do I need two?",
    a: "It depends on your bone, gums and the number of implants. Most cases need two trips: the implant is placed on the first, and the final crown is fitted on the second, usually 3 to 6 months later. Some cases suit immediate loading, where a tooth is fitted soon after placement, so treatment can be completed in one longer stay. Send us your X-rays before you fly and we will tell you which applies to you.",
  },
  {
    q: "How do I share my overseas X-rays or scans before I arrive?",
    a: "Send them to us on WhatsApp as photos, PDFs or files from your dentist abroad, along with your travel dates and what is bothering you. We review them and reply with a preliminary plan, the number of visits and an estimate, so you can book appointments before you book flights.",
  },
  {
    q: "Which payment methods do you accept from international patients?",
    a: "Tell us how you would like to pay when you message us, and we will confirm the options for your treatment before your first visit, along with a written estimate.",
  },
  {
    q: "How do you keep instruments safe and sterile?",
    a: "Instruments go through multi-stage cleaning and autoclave sterilization, single-use items such as needles, gloves and masks are used once only, and surfaces are disinfected between patients. You are welcome to ask about our sterilization process at your visit.",
  },
  {
    q: "Will I get records for my insurer or my dentist back home?",
    a: "Yes. You leave with a clinical summary of the treatment done, and for implants, the implant records. Ask us if your insurer needs a particular format and we will do our best to provide it.",
  },
];

export default function NriDentalCarePage() {
  const wa = branches[0];
  const consultLink = wa ? whatsappUrl(wa.phone.whatsapp, `Hello ${site.name}, I live abroad and would like a pre-visit consultation. My travel dates are: `) : "/contact";

  return (
    <>
      {/* 4.1 Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <span className="glow absolute -right-40 -top-48 -z-10 size-[40rem] [--glow:rgb(197_160_89/0.22)]" aria-hidden="true" />
        <span className="glow absolute -bottom-56 -left-40 -z-10 size-[36rem] [--glow:rgb(54_98_158/0.45)]" aria-hidden="true" />
        <div className="container-page pb-16 pt-6 sm:pb-24 sm:pt-10 [&_nav_a]:text-primary-100 [&_nav_span]:text-primary-100 [&_nav]:text-primary-200">
          <Breadcrumbs items={[{ label: "NRI Dental Care" }]} />
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold">International &amp; NRI Patient Services</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.2rem,1.4rem+3.4vw,3.9rem)] leading-[1.08] tracking-[-0.035em]">
            World-Class Dental Implants &amp; Smile Rehabilitation During Your India Visit
          </h1>
          <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-primary-100 sm:text-lg">
            Typically save about 88% to 95% compared to US, UK, Canada, and Australia dental fees while receiving precision-planned treatment tailored to your travel dates.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row [&>*]:max-sm:w-full">
            <ButtonLink href={consultLink} external size="lg">
              <WhatsAppIcon className="size-5" /> Book a Pre-Visit WhatsApp Consult
            </ButtonLink>
            <ButtonLink href="#cost-calculator" variant="outline-light" size="lg">
              Calculate Treatment Cost <ArrowDown className="size-5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 4.2 Advantages */}
      <section className="section-y" aria-labelledby="why-nri">
        <div className="container-page">
          <SectionHeading eyebrow="Why patients fly in" title={<span id="why-nri">Why NRIs Choose Shree Hari Dental Care</span>} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl border border-line border-t-[3px] border-t-gold bg-white p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-50 text-navy">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-primary-900">{title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4.3 Calculator */}
      <section id="cost-calculator" className="section-y bg-surface" aria-labelledby="calc-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow="Plan your budget"
            title={<span id="calc-heading">Interactive NRI Dental Cost Estimator</span>}
            description="Pick your currency, add the treatments you think you need and compare our indicative fees with typical fees abroad."
          />
          <div className="mt-10">
            <CostCalculator whatsapp={wa?.phone.whatsapp ?? ""} clinicName={site.name} />
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-bold text-primary-900">Indicative fees at a glance</h3>
            <div className="mt-4 overflow-x-auto rounded-3xl border border-line bg-white">
              <table className="w-full min-w-[44rem] text-left text-[0.95rem]">
                <caption className="sr-only">Indicative clinic fees compared with typical fees abroad</caption>
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-bold">Procedure</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Illustrative Clinic Range (INR)</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Approx. USD ($)</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Typical US / UK / Canada Range (USD)</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Approx. Savings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {procedures.map((p) => (
                    <tr key={p.key}>
                      <th scope="row" className="px-5 py-3.5 font-bold text-primary-900">
                        {p.name}
                        {p.unit && ` (${p.unit.replace(/^per/, "Per")})`}
                      </th>
                      <td className="px-5 py-3.5 text-ink-soft">
                        ₹{p.inr[0].toLocaleString("en-IN")} – ₹{p.inr[1].toLocaleString("en-IN")}
                      </td>
                      <td className="px-5 py-3.5 text-ink-soft">{p.usdText}</td>
                      <td className="px-5 py-3.5 text-ink-soft">
                        ${p.abroadUsd[0].toLocaleString("en-US")} – ${p.abroadUsd[1].toLocaleString("en-US")}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full bg-gold-50 px-3 py-1 font-bold text-gold-700">{p.savingText}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-muted">{pricingNote}</p>
          </div>
        </div>
      </section>

      {/* 4.4 Journey */}
      <section className="section-y" aria-labelledby="journey-heading">
        <div className="container-page">
          <SectionHeading eyebrow="Three simple steps" title={<span id="journey-heading">How Your NRI Visit Works</span>} />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {journey.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-line bg-white p-7">
                <span className="font-display text-[2.4rem] leading-none text-accent-600" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold text-primary-900">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4.5 FAQs */}
      <section className="section-y bg-surface" aria-labelledby="nri-faq-heading">
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Before you fly"
            title={<span id="nri-faq-heading">NRI Patient Questions</span>}
            description="Still unsure? Message us on WhatsApp with your travel dates and we will reply with a plan."
          />
          <FaqList faqs={nriFaqs} name="nri-faq" />
        </div>
      </section>

      <CtaBanner className="pt-16 sm:pt-24" title="Planning a trip home?" description="Send us your X-rays and travel dates on WhatsApp, and we will reply with a preliminary plan and estimate before you book." />

      <JsonLd
        data={[
          faqJsonLd(nriFaqs),
          {
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "@id": absoluteUrl("/nri-dental-care#nri-program"),
            name: `${site.name}: NRI & International Patient Services`,
            url: absoluteUrl("/nri-dental-care"),
            description: "Pre-planned dental implants, root canal treatment and crowns for NRI and international patients visiting Gujarat.",
            medicalSpecialty: "Dentistry",
            telephone: wa?.phone.tel,
            parentOrganization: { "@id": absoluteUrl("/#organization") },
            department: branches.map((b) => ({ "@id": absoluteUrl(`/branches/${b.slug}#dentist`) })),
            address: wa && {
              "@type": "PostalAddress",
              streetAddress: wa.streetAddress,
              addressLocality: wa.city,
              addressRegion: wa.state,
              postalCode: wa.postalCode,
              addressCountry: "IN",
            },
          },
        ]}
      />
    </>
  );
}
