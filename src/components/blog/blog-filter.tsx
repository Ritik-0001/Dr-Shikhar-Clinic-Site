"use client";

import { useState, type ReactNode } from "react";
import { blogFilters, type BlogFilterKey } from "@/data/blog";
import { cn } from "@/lib/cn";

/** Category filter for the blog hub. Cards are rendered on the server; this only switches which ones are visible. */
export function BlogFilter({ counts, children }: { counts: Record<string, number>; children: ReactNode }) {
  const [active, setActive] = useState<BlogFilterKey>("all");
  return (
    <div data-blog-filter={active}>
      <div role="group" aria-label="Filter articles by topic" className="mb-10 flex flex-wrap gap-2">
        {blogFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            onClick={() => setActive(f.key)}
            className={cn(
              "min-h-11 cursor-pointer rounded-full border-[1.5px] px-4 text-sm font-bold transition-colors",
              active === f.key ? "border-navy bg-navy text-white" : "border-line bg-white text-primary-900 hover:border-primary-300",
            )}
          >
            {f.label}
            <span className={cn("ml-1.5", active === f.key ? "text-gold" : "text-muted")}>{counts[f.key] ?? 0}</span>
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
