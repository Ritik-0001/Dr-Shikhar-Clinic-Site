"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, Video } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button, ButtonLink } from "@/components/ui/button";
import { branches } from "@/data/branches";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/contact";
import type { Errors } from "@/lib/forms";
import { Field, FieldSet, fieldAria } from "./field";

const VIDEO = "video-consult";

const inquiries = [
  "Dental implants",
  "Root canal treatment",
  "Crowns & bridges",
  "Wisdom tooth / extraction",
  "Smile design & cosmetic dentistry",
  "Braces & clear aligners",
  "Check-up & cleaning",
  "Child's dental visit",
  "NRI treatment plan",
  "Other / not sure",
];

/** Indian or international number: optional +, then 7 to 15 digits. Spaces, dashes and brackets are ignored. */
const isPhone = (v: string) => /^\+?\d{7,15}$/.test(v.replace(/[\s\-().]/g, ""));

/**
 * Lightweight appointment request (Dec 9 spec, Section 6.1): name, phone / WhatsApp, preferred location or video
 * consult, and treatment inquiry. There is no booking backend, so the request opens WhatsApp with the details filled
 * in for the chosen clinic (video consults go to the Nikol number).
 */
export function QuickBookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ link: string; where: string } | null>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("branch");
    if (slug) formRef.current?.querySelector<HTMLInputElement>(`input[name="location"][value="${slug}"]`)?.click();
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const phone = get("phone");
    const location = get("location");
    const inquiry = get("inquiry") || "Other / not sure";
    const note = get("note");

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!isPhone(phone)) next.phone = "Enter a valid phone or WhatsApp number, with the country code if you are outside India.";
    if (!location) next.location = "Please choose a clinic or a video consult.";
    setErrors(next);
    if (Object.keys(next).length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const branch = branches.find((b) => b.slug === location) ?? branches[0];
    const where = location === VIDEO ? "Video consult" : `${branch.shortName}${branch.city !== branch.shortName ? `, ${branch.city}` : ""} clinic`;
    const lines = [
      `Hello ${site.name}, I'd like to book an appointment.`,
      "",
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Preferred: ${where}`,
      `Treatment inquiry: ${inquiry}`,
      ...(note ? [`Note: ${note}`] : []),
    ];
    const link = whatsappUrl(branch.phone.whatsapp, lines.join("\n"));
    window.open(link, "_blank", "noopener,noreferrer");
    setSent({ link, where });
  }

  if (sent) {
    return (
      <div role="status" aria-live="polite" className="rounded-[1.75rem] border border-emerald-200 bg-emerald-50/60 p-7 sm:p-9">
        <CheckCircle2 className="size-10 text-emerald-600" aria-hidden="true" />
        <p className="font-display mt-4 text-2xl text-primary-900">One last step: press send in WhatsApp</p>
        <p className="mt-2 leading-relaxed text-ink-soft">
          We opened WhatsApp with your request for the <strong>{sent.where}</strong>. The team replies there to confirm a time.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={sent.link} variant="whatsapp">
            <WhatsAppIcon className="size-5" /> Open WhatsApp again
          </ButtonLink>
          <Button variant="ghost" onClick={() => setSent(null)}>
            Edit details
          </Button>
        </div>
      </div>
    );
  }

  const options = [
    ...branches.map((b) => ({ value: b.slug, title: `${b.shortName}${b.city !== b.shortName ? `, ${b.city}` : ""}`, sub: b.landmark ?? b.streetAddress, video: false })),
    { value: VIDEO, title: "Video consult", sub: "For NRI and out-of-town patients", video: true },
  ];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6" aria-label="Appointment request">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" className="field" {...fieldAria("name", errors.name)} />
        </Field>
        <Field label="Phone / WhatsApp number" htmlFor="phone" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" className="field" {...fieldAria("phone", errors.phone)} />
        </Field>
      </div>

      <FieldSet legend="Preferred location" required error={errors.location}>
        <div className="grid gap-3 sm:grid-cols-3">
          {options.map((o) => (
            <label key={o.value} className="group relative cursor-pointer">
              <input type="radio" name="location" value={o.value} className="peer sr-only" />
              <span className="flex h-full gap-3 rounded-2xl border-[1.5px] border-line bg-white p-4 transition-colors hover:border-primary-900/40 peer-checked:border-navy peer-checked:ring-4 peer-checked:ring-primary-900/5 peer-focus-visible:ring-4 peer-focus-visible:ring-primary-300">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-primary-50 text-navy group-has-[:checked]:bg-navy group-has-[:checked]:text-white">
                  {o.video ? <Video className="size-[1.1rem]" aria-hidden="true" /> : <MapPin className="size-[1.1rem]" aria-hidden="true" />}
                </span>
                <span>
                  <span className="block font-bold text-primary-900">{o.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted">{o.sub}</span>
                </span>
              </span>
            </label>
          ))}
        </div>
      </FieldSet>

      <Field label="Treatment inquiry" htmlFor="inquiry">
        <select id="inquiry" name="inquiry" defaultValue="" className="field">
          <option value="">Choose a treatment</option>
          {inquiries.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Anything else" htmlFor="note">
        <textarea id="note" name="note" rows={2} className="field" placeholder="e.g. Pain in a lower back tooth, or your travel dates" />
      </Field>

      <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <WhatsAppIcon className="size-5" /> Request appointment
        </Button>
        <p className="text-sm text-muted sm:max-w-xs">Your request opens in WhatsApp for you to check and send.</p>
      </div>
    </form>
  );
}
