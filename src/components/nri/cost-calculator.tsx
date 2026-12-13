"use client";

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { currencies, inrFormat, money, pricingNote, procedures, ratesUpdated, savingPct as memoSaving, type CurrencyCode } from "@/data/nri-pricing";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/contact";

const MAX_QTY = 28;
/** Abroad benchmarks are in US dollars; convert them to rupees with the configured dollar rate. */
const usdRate = currencies.find((c) => c.code === "USD")?.inrPerUnit ?? 84.5;

/**
 * Interactive NRI cost estimator (Dec 9 spec, Section 4.3): currency toggle, quantity steppers, a live summary
 * card and a "Send this quote on WhatsApp" button that writes the selection into a WhatsApp message.
 */
export function CostCalculator({ whatsapp, clinicName }: { whatsapp: string; clinicName: string }) {
  const [code, setCode] = useState<CurrencyCode>("USD");
  const [qty, setQty] = useState<Record<string, number>>({ consult: 1 });
  const currency = currencies.find((c) => c.code === code) ?? currencies[0];

  const totals = useMemo(() => {
    let lo = 0;
    let hi = 0;
    let abroadLo = 0;
    let abroadHi = 0;
    // Savings use the memo's own per-procedure figures (~88% to ~95%), so the calculator matches the fee table
    // and the page copy instead of showing a separately computed number.
    let savingInr = 0;
    for (const p of procedures) {
      const n = qty[p.key] ?? 0;
      lo += p.inr[0] * n;
      hi += p.inr[1] * n;
      abroadLo += p.abroadUsd[0] * n * usdRate;
      abroadHi += p.abroadUsd[1] * n * usdRate;
      savingInr += (((p.abroadUsd[0] + p.abroadUsd[1]) / 2) * n * usdRate * memoSaving(p)) / 100;
    }
    const abroadMid = (abroadLo + abroadHi) / 2;
    const savingPct = abroadMid > 0 ? Math.round((savingInr / abroadMid) * 100) : 0;
    return { lo, hi, abroadLo, abroadHi, savingInr, savingPct, count: Object.values(qty).reduce((a, b) => a + b, 0) };
  }, [qty]);

  const step = (key: string, delta: number) =>
    setQty((q) => ({ ...q, [key]: Math.min(MAX_QTY, Math.max(0, (q[key] ?? 0) + delta)) }));

  const message = useMemo(() => {
    const lines = [`Hello ${clinicName}, I'd like a pre-visit consultation. My estimate from your NRI cost calculator:`, ""];
    for (const p of procedures) {
      const n = qty[p.key] ?? 0;
      if (n > 0) lines.push(`- ${p.name} x ${n}: ${money(p.inr[0] * n, currency)} to ${money(p.inr[1] * n, currency)}`);
    }
    lines.push("");
    lines.push(`Estimated clinic total: ${money(totals.lo, currency)} to ${money(totals.hi, currency)} (${inrFormat(totals.lo)} to ${inrFormat(totals.hi)})`);
    lines.push(`Currency: ${currency.code}`);
    lines.push("");
    lines.push("My travel dates: ");
    lines.push("I can share my X-rays / scans: yes / no");
    return lines.join("\n");
  }, [qty, currency, totals, clinicName]);

  const empty = totals.count === 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr] lg:items-start">
      <div className="rounded-[1.75rem] border border-line bg-white p-5 shadow-card sm:p-8">
        <fieldset>
          <legend className="text-sm font-extrabold uppercase tracking-[0.14em] text-primary-900">Show prices in</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {currencies.map((c) => (
              <button
                key={c.code}
                type="button"
                aria-pressed={c.code === code}
                onClick={() => setCode(c.code)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-full border-[1.5px] px-4 text-sm font-bold transition-colors",
                  c.code === code ? "border-navy bg-navy text-white" : "border-line bg-white text-primary-900 hover:border-primary-300",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        <ul className="mt-7 divide-y divide-line border-y border-line">
          {procedures.map((p) => {
            const n = qty[p.key] ?? 0;
            return (
              <li key={p.key} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
                <div className="min-w-0 flex-1 basis-56">
                  <p className="font-bold leading-snug text-primary-900">
                    {p.name}
                    {p.unit && <span className="font-semibold text-muted"> ({p.unit})</span>}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    Clinic: {money(p.inr[0], currency)} to {money(p.inr[1], currency)} · Abroad: {money(p.abroadUsd[0] * usdRate, currency)} to{" "}
                    {money(p.abroadUsd[1] * usdRate, currency)}
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-full border border-line p-1" role="group" aria-label={`Quantity of ${p.name}`}>
                  <button
                    type="button"
                    onClick={() => step(p.key, -1)}
                    disabled={n === 0}
                    aria-label={`Remove one ${p.name}`}
                    className="grid size-10 cursor-pointer place-items-center rounded-full text-primary-900 transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <output aria-live="polite" className="w-8 text-center text-lg font-extrabold tabular-nums text-primary-900">
                    {n}
                  </output>
                  <button
                    type="button"
                    onClick={() => step(p.key, 1)}
                    disabled={n >= MAX_QTY}
                    aria-label={`Add one ${p.name}`}
                    className="grid size-10 cursor-pointer place-items-center rounded-full bg-navy text-white transition-colors hover:bg-primary-800 disabled:opacity-35"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-muted">Exchange rates are approximate ({ratesUpdated}). Abroad ranges are typical US, UK and Canada fees.</p>
      </div>

      <aside aria-label="Your estimate" className="lg:sticky lg:top-28">
        <div className="rounded-[1.75rem] bg-navy p-6 text-white shadow-lift sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">Your estimate</p>
          <dl className="mt-5 grid gap-5" aria-live="polite">
            <div>
              <dt className="text-sm text-primary-200">Estimated clinic total</dt>
              <dd className="font-display mt-1 text-[2rem] leading-tight">
                {empty ? "—" : `${money(totals.lo, currency)} – ${money(totals.hi, currency)}`}
              </dd>
              {!empty && code !== "INR" && (
                <dd className="mt-0.5 text-sm text-primary-200">
                  {inrFormat(totals.lo)} – {inrFormat(totals.hi)}
                </dd>
              )}
            </div>
            <div>
              <dt className="text-sm text-primary-200">Typical cost abroad</dt>
              <dd className="mt-1 text-xl font-bold">{empty ? "—" : `${money(totals.abroadLo, currency)} – ${money(totals.abroadHi, currency)}`}</dd>
            </div>
            <div>
              <dt className="text-sm text-primary-200">Estimated savings</dt>
              <dd className="mt-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-4 py-2 font-extrabold text-primary-950">
                  {empty ? "Add a treatment" : `About ${totals.savingPct}% · ${money(totals.savingInr, currency)}`}
                </span>
              </dd>
            </div>
          </dl>

          <a
            href={empty ? undefined : whatsappUrl(whatsapp, message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={empty}
            className={cn(
              "mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-accent-600 px-6 font-bold text-white shadow-cta transition-colors hover:bg-accent-700",
              empty && "pointer-events-none opacity-50",
            )}
          >
            <WhatsAppIcon className="size-5" /> Send This Quote on WhatsApp
          </a>
        </div>
        <p className="mt-4 rounded-2xl border border-gold/60 bg-gold-50 p-4 text-sm leading-relaxed text-ink-soft">{pricingNote}</p>
      </aside>
    </div>
  );
}
