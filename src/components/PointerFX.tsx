"use client";

import { useEffect } from "react";

// Effets liés à la souris (uniquement avec une souris / un trackpad) :
// - [data-spotlight] : position du halo (--mx, --my)
// - [data-tilt]      : projecteur (--x, --y) + inclinaison 3D (--rx, --ry)
export default function PointerFX() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    const on = (el: HTMLElement, type: "pointermove" | "pointerleave", fn: (e: PointerEvent) => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
      on(el, "pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      on(el, "pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--x", `${x}px`);
        el.style.setProperty("--y", `${y}px`);
        if (!reduceMotion) {
          el.style.setProperty("--ry", `${(x / r.width - 0.5) * 7}deg`);
          el.style.setProperty("--rx", `${(0.5 - y / r.height) * 7}deg`);
        }
      });
      on(el, "pointerleave", () => {
        for (const v of ["--x", "--y"]) el.style.setProperty(v, "-999px");
        for (const v of ["--rx", "--ry"]) el.style.setProperty(v, "0deg");
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
