import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { branches } from "@/data/branches";
import { primaryNav, treatmentLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/contact";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { ScrollProgress } from "./scroll-progress";

/**
 * Sticky navy navigation bar (Dec 9 spec): logo on the left, six links in the centre, and on the right the red
 * Book Appointment button plus a direct WhatsApp chat button.
 * Note: the container must stay un-positioned so the mega menu can span the whole bar.
 */
export function Header() {
  const wa = branches[0];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white">
      <div className="container-page flex h-16 items-stretch justify-between gap-6 sm:h-[4.5rem]">
        <Link href="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center rounded-lg">
          <Logo reversed height={40} eager />
        </Link>

        <DesktopNav items={primaryNav} treatments={treatmentLinks} />

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <ButtonLink href="/contact">Book Appointment</ButtonLink>
          </div>
          {wa && (
            <a
              href={whatsappUrl(wa.phone.whatsapp, `Hello ${site.name}, I'd like to ask about an appointment.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="grid size-11 shrink-0 place-items-center self-center rounded-full bg-whatsapp-deep text-white transition-colors hover:bg-[#0c6a38]"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          )}
          <MobileMenu />
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
