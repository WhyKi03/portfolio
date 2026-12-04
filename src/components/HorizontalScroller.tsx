"use client";

import { useEffect, useRef } from "react";

// Défilement horizontal piloté par le scroll vertical (écrans larges uniquement).
// Sur mobile ou avec animations réduites : simple pile verticale.
export default function HorizontalScroller({ children }: { children: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;
    let raf = 0;

    const update = () => {
      if (!mq.matches || distance <= 0) return;
      const progress = Math.min(1, Math.max(0, -outer.getBoundingClientRect().top / distance));
      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
      outer.style.setProperty("--progress", String(progress));
    };
    const measure = () => {
      if (!mq.matches) {
        outer.style.height = "";
        track.style.transform = "";
        outer.style.setProperty("--progress", "0");
        return;
      }
      distance = track.scrollWidth - window.innerWidth;
      outer.style.height = `${distance + window.innerHeight}px`;
      update();
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div ref={outerRef} className="relative">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:overflow-hidden">
        <div ref={trackRef} className="flex flex-col gap-6 px-6 md:px-10 lg:flex-row lg:items-stretch lg:gap-8 lg:px-16 lg:will-change-transform">
          {children}
        </div>
        {/* Progression du défilement horizontal */}
        <div className="absolute inset-x-16 bottom-10 hidden h-px bg-line lg:block" aria-hidden>
          <div
            className="h-full origin-left bg-linear-to-r from-c-petrol via-c-violet to-c-amber"
            style={{ transform: "scaleX(var(--progress, 0))" }}
          />
        </div>
      </div>
    </div>
  );
}
