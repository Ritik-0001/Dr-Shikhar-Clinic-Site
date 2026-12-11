import { CalendarCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { branches } from "@/data/branches";
import { whatsappUrl } from "@/lib/contact";

/**
 * "Dentistry beyond borders": treatment planned around an NRI patient's visit home (Oct 27 and Dec 5 calls).
 * TODO(client): placeholder copy. Replace with the client's own text when it arrives, and confirm the section name.
 */
const steps = [
  { title: "Share before you fly", text: "Send us your X-rays, photos or a short note about the problem on WhatsApp." },
  { title: "A plan that fits your dates", text: "We plan the treatment and the number of visits around how long you are in India." },
  { title: "Treatment during your stay", text: "Appointments are booked ahead, so you spend your holiday with family, not in a waiting room." },
  { title: "Follow-up once you are back", text: "Questions after you return are answered on WhatsApp, and any next step is planned for your next visit." },
];

export function NriSection() {
  const contact = branches[0];
  return (
    <section className="defer-render section-y" aria-labelledby="nri-heading">
      <div className="container-page grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="lg:self-start">
          <SectionHeading
            eyebrow="Dentistry beyond borders"
            title={<span id="nri-heading">Coming home from abroad? Plan your treatment around your trip</span>}
            description="Many of our patients live outside India. We plan their dental treatment around their holidays, so it is done well within the time they have."
          />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row [&>*]:max-sm:w-full">
            {contact && (
              <ButtonLink href={whatsappUrl(contact.phone.whatsapp, "Hello, I live abroad and would like to plan my dental treatment for my next visit.")} external variant="whatsapp" size="lg">
                <WhatsAppIcon className="size-5" aria-hidden="true" /> Plan on WhatsApp
              </ButtonLink>
            )}
            <ButtonLink href="/appointment" variant="outline" size="lg">
              <CalendarCheck className="size-5" aria-hidden="true" /> Book Appointment
            </ButtonLink>
          </div>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-line bg-white p-6">
              <span className="font-display text-[2rem] leading-none text-accent-600" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug text-primary-900">{s.title}</h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
