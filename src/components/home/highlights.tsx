/** Clinical highlights strip (Dec 9 spec, Section 1.2): navy bar, white text, gold dividers. */
const highlights = ["3D Guided Implantology", "Single-Sitting Root Canals", "Strict Sterilization Protocols", "Transparent Treatment Plans"];

export function ClinicalHighlights() {
  return (
    <section aria-label="Clinical highlights" className="bg-navy text-white">
      <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <li
            key={h}
            className={[
              "flex min-h-20 items-center justify-center px-3 py-5 text-center text-[0.95rem] font-bold leading-snug sm:text-base",
              i % 2 === 1 ? "border-l border-gold/70" : "",
              i >= 2 ? "border-t border-gold/70 lg:border-t-0" : "",
              i === 2 ? "lg:border-l" : "",
            ].join(" ")}
          >
            {h}
          </li>
        ))}
      </ul>
    </section>
  );
}
