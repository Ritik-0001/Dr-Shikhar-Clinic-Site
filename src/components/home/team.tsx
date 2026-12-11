import { DoctorPortrait } from "@/components/sections/doctor-portrait";
import { SectionHeading } from "@/components/ui/section-heading";
import { doctors } from "@/data/doctors";

/**
 * Home-page team carousel (Dec 5 call): consultants and permanent dentists with photo, name, degree and
 * specialties. Swipeable on phones. Hidden while the founder is the only doctor listed, because the founder
 * section above already introduces him.
 */
export function TeamCarousel() {
  if (doctors.length < 2) return null;
  return (
    <section className="defer-render section-y pt-0 sm:pt-0" aria-labelledby="team-heading">
      <div className="container-page">
        <SectionHeading eyebrow="Our team" title={<span id="team-heading">The dentists who will look after you</span>} />
        <div tabIndex={0} role="region" aria-label="Our dentists" className="swipe-row mt-10 md:grid-cols-3 lg:grid-cols-4">
          {doctors.map((d) => (
            <div key={d.slug} className="rounded-3xl border border-line bg-white p-4">
              <DoctorPortrait doctor={d} className="shadow-none" />
              <p className="font-display mt-4 text-xl leading-tight text-primary-900">{d.name}</p>
              <p className="mt-1 text-sm font-semibold text-ink-soft">
                {d.credential} · {d.title}
              </p>
              {d.specialties && d.specialties.length > 0 && <p className="mt-2 text-sm leading-snug text-muted">{d.specialties.join(", ")}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
