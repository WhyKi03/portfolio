"use client";

import { useEffect } from "react";

// Effets liés à la souris (uniquement avec une souris / un trackpad) :
// - [data-tilt]     : projecteur (--x, --y) + inclinaison 3D (--rx, --ry)
// - [data-magnetic] : l'élément est attiré vers le curseur
export default function PointerFX() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const on = (el: HTMLElement, type: "pointermove" | "pointerleave", fn: (e: PointerEvent) => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      on(el, "pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--x", `${x}px`);
        el.style.setProperty("--y", `${y}px`);
        if (!reduceMotion) {
          el.style.setProperty("--ry", `${(x / r.width - 0.5) * 6}deg`);
          el.style.setProperty("--rx", `${(0.5 - y / r.height) * 6}deg`);
        }
      });
      on(el, "pointerleave", () => {
        for (const v of ["--x", "--y"]) el.style.setProperty(v, "-999px");
        for (const v of ["--rx", "--ry"]) el.style.setProperty(v, "0deg");
      });
    });

    if (!reduceMotion) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        el.style.transition = "transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)";
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.4}px)`;
        });
        on(el, "pointerleave", () => (el.style.transform = ""));
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
