import { SiteImage } from "@/components/ui/site-image";
import { branches } from "@/data/branches";
import { getPhoto, type SitePhoto } from "@/lib/cms/content";

/**
 * A subtle strip of clinic photos under the treatments (Dec 5 call): what each branch has.
 * Photos are uploaded in the admin panel (Clinics group, "gallery" slots). Until at least one is uploaded the
 * section is not shown at all, so the home page never displays empty frames.
 */
export async function ClinicGallery() {
  const rows = await Promise.all(
    branches.map(async (b) => {
      const photos = await Promise.all([1, 2, 3].map((n) => getPhoto(`gallery-${b.slug}-${n}`)));
      return { branch: b, photos: photos.filter((p): p is SitePhoto => p !== null) };
    }),
  );
  const filled = rows.filter((r) => r.photos.length > 0);
  if (filled.length === 0) return null;

  return (
    <section className="defer-render pb-16 sm:pb-24" aria-labelledby="gallery-heading">
      <div className="container-page">
        <h2 id="gallery-heading" className="eyebrow">
          Inside our clinics
        </h2>
        <div className="mt-6 grid gap-8">
          {filled.map(({ branch, photos }) => (
            <div key={branch.slug}>
              <p className="text-sm font-bold text-ink-soft">
                {branch.shortName}
                {branch.city !== branch.shortName && `, ${branch.city}`}
              </p>
              <ul className="swipe-row mt-3 md:grid-cols-3">
                {photos.map((photo) => (
                  <li key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-primary-950">
                    <SiteImage src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 33vw, 84vw" className="object-cover" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
