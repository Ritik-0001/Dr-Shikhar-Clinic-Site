"use client";

import { useEffect, useState } from "react";
import type { SitePhoto } from "@/lib/cms/content";
import { SiteImage } from "@/components/ui/site-image";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 5000;

/** Crossfading clinic photos for the home hero arch. Pauses on hover and when the visitor prefers reduced motion. */
export function HeroSlideshow({ slides }: { slides: SitePhoto[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div
      className="absolute inset-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of our clinic"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className={cn("absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none", i === active ? "opacity-100" : "opacity-0")}
          aria-hidden={i !== active}
        >
          <SiteImage src={slide.src} alt={slide.alt} fill sizes="(min-width: 1024px) 28rem, 70vw" className="object-cover" preload={i === 0} />
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${slides.length}`}
              aria-current={i === active}
              className={cn("h-2 rounded-full transition-[width,background-color] duration-300", i === active ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
