import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { Logo } from "@/components/ui/logo";
import { branches, directionsUrl } from "@/data/branches";
import { site } from "@/data/site";
import { telUrl, whatsappUrl } from "@/lib/contact";

const heading = "text-xs font-extrabold uppercase tracking-[0.16em] text-gold";
const link = "inline-flex min-h-10 items-center rounded-md text-primary-100 transition-colors hover:text-white lg:min-h-9";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Dr. Shikhar", href: "/about" },
  { label: "Treatments", href: "/treatments" },
  { label: "NRI Dental Care", href: "/nri-dental-care" },
  { label: "NRI Cost Calculator", href: "/nri-dental-care#cost-calculator" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Blog", href: "/blog" },
  { label: "Book an Appointment", href: "/contact" },
];

/**
 * Navy footer (Dec 9 spec): column 1 clinic overview, registration and social links; column 2 quick links
 * (with a direct jump to the NRI cost calculator); columns 3 and 4 one clinic each with hours, phone and map.
 */
export function Footer() {
  return (
    <footer className="defer-render relative isolate overflow-hidden bg-navy text-primary-100">
      <div className="container-page pb-28 pt-14 sm:pt-20 lg:pb-10">
        <div className="grid gap-x-10 gap-y-11 sm:grid-cols-2 lg:grid-cols-[1.25fr_.8fr_1fr_1fr]">
          {/* 1. Clinic overview */}
          <div>
            <Link href="/" aria-label={`${site.name} home`} className="inline-block rounded-lg">
              <Logo reversed height={46} />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed">
              Guided dental implants, single-sitting root canals and family dentistry in Nikol, Ahmedabad and Dhrangadhra, led by {site.founder.name}.
            </p>
            <p className="mt-4 border-l-2 border-gold pl-3 text-sm leading-relaxed">
              <span className="block font-bold text-white">{site.founder.name}</span>
              {site.founder.credential}
              {site.registration && <span className="block">{site.registration}</span>}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram @${site.instagram.handle}`}
                className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-primary-900"
              >
                <InstagramIcon className="size-5" />
              </a>
              {branches[0] && (
                <a
                  href={whatsappUrl(branches[0].phone.whatsapp, `Hello ${site.name}, I'd like to book an appointment.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-whatsapp"
                >
                  <WhatsAppIcon className="size-5" />
                </a>
              )}
            </div>
          </div>

          {/* 2. Quick links */}
          <nav aria-label="Quick links">
            <h2 className={heading}>Quick links</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:grid-cols-1 lg:mt-4">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3 & 4. One clinic per column */}
          {branches.map((b) => (
            <div key={b.slug}>
              <h2 className={heading}>
                {b.city === b.shortName ? `${b.city} clinic` : `${b.city} (${b.shortName}) clinic`}
              </h2>
              <address className="mt-4 flex gap-2 text-sm not-italic leading-relaxed">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {b.fullAddress}
                  {b.landmark && <span className="mt-1 block text-primary-200">Landmark: {b.landmark}</span>}
                </span>
              </address>
              <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {site.hours.label}
                  {site.hours.sessions.map((s) => (
                    <span key={s.name} className="block">
                      {s.display}
                    </span>
                  ))}
                  <span className="block text-primary-200">{site.hours.closedLabel} closed</span>
                </span>
              </p>
              <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                <a href={telUrl(b)} className="inline-flex min-h-10 items-center gap-1.5 font-bold text-white hover:underline">
                  <Phone className="size-3.5" aria-hidden="true" /> {b.phone.display}
                </a>
                <a href={directionsUrl(b)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1 hover:text-white">
                  Google Maps <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-primary-200">A {site.parentCompany} company</p>
        </div>
      </div>
    </footer>
  );
}
