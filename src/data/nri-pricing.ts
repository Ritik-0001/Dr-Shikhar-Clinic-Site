/**
 * NRI cost calculator config (Dec 9 spec, Section 4.3). Everything the calculator needs lives in this one file,
 * so prices and exchange rates can be updated without touching the page.
 *
 * Clinic ranges and abroad benchmarks are copied exactly from Dr. Shikhar's memo. They are indicative only:
 * the page always shows the memo's mandatory note under the calculator.
 */

export type CurrencyCode = "USD" | "GBP" | "CAD" | "AUD" | "AED" | "INR";

export type Currency = {
  code: CurrencyCode;
  label: string;
  symbol: string;
  /** Rupees per one unit of this currency. Update these together, and change `ratesUpdated` below. */
  inrPerUnit: number;
};

/** Approximate rates, rounded. TODO(client): refresh from time to time (or ask us to). */
export const ratesUpdated = "December 2026";

export const currencies: Currency[] = [
  { code: "USD", label: "USD ($)", symbol: "$", inrPerUnit: 84.5 },
  { code: "GBP", label: "GBP (£)", symbol: "£", inrPerUnit: 107 },
  { code: "CAD", label: "CAD (C$)", symbol: "C$", inrPerUnit: 61 },
  { code: "AUD", label: "AUD (A$)", symbol: "A$", inrPerUnit: 55 },
  { code: "AED", label: "AED (د.إ)", symbol: "AED ", inrPerUnit: 23 }, // Latin prefix: the Arabic sign reorders inside English text
  { code: "INR", label: "INR (₹)", symbol: "₹", inrPerUnit: 1 },
];

export type PricedProcedure = {
  key: string;
  name: string;
  unit?: string;
  /** Illustrative clinic range in rupees */
  inr: [number, number];
  /** Approximate dollar range as printed in the memo */
  usdText: string;
  /** Typical US / UK / Canada range in US dollars */
  abroadUsd: [number, number];
  /** Approximate saving as printed in the memo */
  savingText: string;
};

/** The memo's saving as a number (e.g. "~92%" -> 92). The calculator and the page copy both use these figures. */
export const savingPct = (p: PricedProcedure) => Number(p.savingText.replace(/[^0-9.]/g, ""));

export const procedures: PricedProcedure[] = [
  { key: "consult", name: "Consultation & Digital X-Ray", inr: [400, 800], usdText: "~$5 – $10", abroadUsd: [150, 250], savingText: "~95%" },
  { key: "rct", name: "Single-Sitting Root Canal (RCT)", inr: [4500, 7000], usdText: "~$55 – $85", abroadUsd: [900, 1500], savingText: "~92%" },
  { key: "crown", name: "Zirconia Crown", unit: "per tooth", inr: [8000, 14000], usdText: "~$95 – $165", abroadUsd: [1200, 1800], savingText: "~90%" },
  { key: "implant", name: "Guided Dental Implant", inr: [30000, 45000], usdText: "~$355 – $530", abroadUsd: [3500, 5000], savingText: "~88%" },
  { key: "extraction", name: "Surgical Wisdom Tooth Extraction", inr: [3500, 8000], usdText: "~$42 – $95", abroadUsd: [400, 800], savingText: "~88%" },
];

/** Mandatory note from the memo, shown word for word under the calculator. */
export const pricingNote =
  "Displayed figures are indicative estimates for standard cases. Exact treatment plans and fees are finalized following clinical and radiographic evaluation.";

export const inrFormat = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Rounds a converted amount to a friendly figure in the chosen currency. */
export function money(amountInr: number, c: Currency) {
  if (c.code === "INR") return inrFormat(amountInr);
  const v = amountInr / c.inrPerUnit;
  const rounded = v >= 1000 ? Math.round(v / 10) * 10 : Math.round(v);
  return `${c.symbol}${rounded.toLocaleString("en-US")}`;
}
