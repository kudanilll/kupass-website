"use client";

import { gsap } from "@/lib/gsap";
import { useEffect } from "react";

/** The fill floods in from the side the pointer enters. */
function buttonFill() {
  const off: (() => void)[] = [];
  for (const btn of document.querySelectorAll<HTMLElement>("[data-fill]")) {
    const fill = btn.querySelector<HTMLElement>(".btn__fill");
    if (!fill) continue;
    const at = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      return `${e.clientX - r.left}px ${e.clientY - r.top}px`;
    };
    let closed = true;
    let tween: gsap.core.Tween | undefined;
    const open = (from: string) => {
      if (closed) gsap.set(fill, { clipPath: `circle(0% at ${from})` });
      closed = false;
      btn.classList.add("is-filled");
      tween = gsap.to(fill, {
        clipPath: `circle(150% at ${from})`,
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
    };
    const close = (from: string) => {
      btn.classList.remove("is-filled");
      tween = gsap.to(fill, {
        clipPath: `circle(0% at ${from})`,
        duration: 0.5,
        ease: "power3.out",
        overwrite: true,
        onComplete: () => {
          closed = true;
        },
      });
    };
    const enter = (e: PointerEvent) => open(at(e));
    const leave = (e: PointerEvent) => close(at(e));
    const focus = () => btn.matches(":focus-visible") && open("50% 50%");
    const blur = () => close("50% 50%");
    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    btn.addEventListener("focus", focus);
    btn.addEventListener("blur", blur);
    off.push(() => {
      btn.removeEventListener("pointerenter", enter);
      btn.removeEventListener("pointerleave", leave);
      btn.removeEventListener("focus", focus);
      btn.removeEventListener("blur", blur);
      tween?.kill();
      fill.style.removeProperty("clip-path");
      btn.classList.remove("is-filled");
    });
  }
  return () => {
    for (const cleanup of off) cleanup();
  };
}

export function ButtonMotion() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      buttonFill,
    );
    return () => media.revert();
  }, []);

  return null;
}
