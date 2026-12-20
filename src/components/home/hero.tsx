import { ArrowRight, CalendarCheck } from "lucide-react";
import { OpenNow } from "@/components/branches/open-now";
import { HeroSlideshow } from "@/components/home/hero-slideshow";
import { ButtonLink } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { site } from "@/data/site";
import { getPhoto, type SitePhoto } from "@/lib/cms/content";

/** Clinic photos for the right column while Dr. Shikhar's portrait has not been uploaded. Empty slots are skipped. */
async function heroSlides(): Promise<SitePhoto[]> {
  const ids = ["home-hero", "home-slide-1", "home-slide-2", "home-slide-3", "home-slide-4", "home-slide-5"];
  const photos = await Promise.all(ids.map((id) => getPhoto(id)));
  return photos.filter((p): p is SitePhoto => p !== null);
}

/**
 * Home hero (Dec 9 spec, Section 1.1): two columns on white. Left: eyebrow, H1, subheadline, red "Book an Appointment"
 * and navy outline "NRI Cost Calculator". Right: Dr. Shikhar's portrait, loaded with priority.
 * The portrait is the photo Dr. Shikhar sent (Dec 20); an upload in the admin panel (Team group, "Dr. Shikhar Selara")
 * replaces it. Without any portrait the clinic photo slideshow fills the space.
 */
export async function Hero() {
  const portrait = await getPhoto("doctor-dr-shikhar-selara");
  const slides = portrait ? [] : await heroSlides();

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="container-page grid items-center gap-10 pb-14 pt-8 sm:pb-20 sm:pt-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-14 lg:pb-24 lg:pt-16">
        <div>
          <p className="text-[0.6875rem] font-extrabold uppercase tracking-[0.18em] text-gold-700 sm:text-xs">
            Shree Hari Dental Care • Ahmedabad &amp; Dhrangadhra
          </p>

          <h1 className="font-display mt-5 text-[clamp(2.3rem,1.3rem+4.2vw,4.4rem)] leading-[1.07] tracking-[-0.032em] text-primary-900">
            Precision Guided Dental Implants &amp; Modern Family Dentistry
          </h1>

          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted sm:text-lg">
            Comprehensive, patient-focused dental care led by {site.founder.name}, combining computer-guided implantology, single-sitting root canals, and
            transparent treatment planning.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row [&>*]:max-sm:w-full">
            <ButtonLink href="/contact" size="lg">
              <CalendarCheck className="size-5" aria-hidden="true" /> Book an Appointment
            </ButtonLink>
            <ButtonLink href="/nri-dental-care#cost-calculator" variant="outline" size="lg" className="border-navy">
              NRI Cost Calculator <ArrowRight className="size-5" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-7 text-[0.95rem] font-semibold text-ink-soft">
            <OpenNow />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-[24rem] lg:max-w-[28rem]">
          <div className="relative aspect-[4/5]">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[2rem] border-2 border-gold sm:translate-x-4 sm:translate-y-4" aria-hidden="true" />
            <div className="relative isolate size-full overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-navy shadow-lift">
              {portrait ? (
                <SiteImage
                  src={portrait.src}
                  alt={`${site.founder.name} at ${site.name}`}
                  fill
                  sizes="(min-width: 1024px) 28rem, 80vw"
                  className="object-cover"
                  preload
                />
              ) : (
                <HeroSlideshow slides={slides} />
              )}
            </div>
            {portrait && (
              <div className="absolute -left-3 bottom-[10%] rounded-2xl border-l-4 border-gold bg-white px-4 py-3 shadow-card sm:-left-8">
                <p className="text-sm font-extrabold leading-tight text-primary-900">{site.founder.name}</p>
                <p className="text-xs font-semibold text-muted">{site.founder.credential}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
