"use client";

import { useEffect, useRef } from "react";

// Rond en négatif qui suit la souris avec inertie et grossit sur les éléments cliquables.
// Décoratif : le curseur normal reste visible. Désactivé au tactile et si animations réduites.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const s = { x: -100, y: -100, tx: -100, ty: -100, scale: 1, ts: 1 };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      s.tx = e.clientX;
      s.ty = e.clientY;
      const target = e.target instanceof Element ? e.target.closest("a, button, [data-cursor]") : null;
      s.ts = target ? 3.2 : 1;
      el.style.opacity = "1";
    };
    const onLeave = () => (el.style.opacity = "0");
    const loop = () => {
      s.x += (s.tx - s.x) * 0.2;
      s.y += (s.ty - s.y) * 0.2;
      s.scale += (s.ts - s.scale) * 0.15;
      el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%) scale(${s.scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[85] size-5 rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-300"
    />
  );
}
