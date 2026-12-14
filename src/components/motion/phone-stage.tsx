"use client";

import type { PhoneScene } from "@/components/motion/pixel-phone-canvas";
import { GL_QUERY } from "@/common/site";
import {
  glEligible,
  phoneIntro,
  settleGl,
} from "@/components/motion/phone-signal";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
// [pitch, yaw, roll] per slot. Yaw only grows, so every flight turns the same way.
const POSES: Record<string, [number, number, number]> = {
  hero: [0.08, -0.22, -0.28],
  idea: [0.1, Math.PI - 0.42, 0.16], // shows the back and camera bar
  dock: [0.04, TAU + 0.3, -0.06],
  privacy: [0, TAU, 0],
  download: [0.14, TAU * 2 - 0.32, -0.2],
};
const CAMERA_Z = 12;

type Slot = { x: number; y: number; h: number; pose: [number, number, number] };

/** Layout position, ignoring transforms, so reveals and tilts never shake the phone. */
function measureSlot(el: HTMLElement): Slot {
  let x = 0;
  let y = 0;
  for (
    let node: HTMLElement | null = el;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return {
    x: x + el.offsetWidth / 2,
    y: y + el.offsetHeight / 2,
    h: el.offsetHeight,
    pose: POSES[el.dataset.phoneSlot ?? "hero"] ?? POSES.hero,
  };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** One driver: scroll position decides where the phone is, which slot it docks in and how it turns. */
function drive(phone: PhoneScene, onLate: () => void) {
  const root = document.documentElement;
  const visibleHeight =
    2 * CAMERA_Z * Math.tan((phone.camera.fov * Math.PI) / 360);
  phone.camera.position.set(0, 0, CAMERA_Z);
  let slots: Slot[] = [];
  let vw = 0;
  let vh = 0;
  const pointer = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  let drawn = true;

  const measure = () => {
    if (vw !== innerWidth || vh !== innerHeight) {
      vw = innerWidth;
      vh = innerHeight;
      phone.setSize(vw, vh);
    }
    slots = Array.from(
      document.querySelectorAll<HTMLElement>("[data-phone-slot]"),
    )
      .filter((el) => el.offsetParent !== null)
      .map(measureSlot);
  };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / vw - 0.5;
    pointer.y = e.clientY / vh - 0.5;
  };

  const tick = (time: number) => {
    const phase = root.dataset.heroIntro;
    if (phoneIntro.fallback) {
      if (!phase) onLate();
      return;
    }
    const warmingUp = phase === "loading";
    // Draw the docked pose once while hidden so its shaders are ready for the rise.
    if (phase === "opening" || (warmingUp && root.classList.contains("gl-on")))
      return;
    if (!slots.length) return;
    const center = scrollY + vh / 2;
    let i = 0;
    while (i < slots.length - 1 && slots[i + 1].y <= center) i++;
    const a = slots[i];
    const b = slots[Math.min(i + 1, slots.length - 1)];
    // Stay docked for the first and last stretch of each gap, then fly.
    const raw = a === b || center <= a.y ? 0 : (center - a.y) / (b.y - a.y);
    const t = smooth(gsap.utils.clamp(0, 1, (raw - 0.14) / 0.72));
    const arc = Math.sin(Math.PI * t);

    const unit = visibleHeight / vh;
    const x = mix(a.x - vw / 2, b.x - vw / 2, t) * unit;
    const y = -mix(a.y - center, b.y - center, t) * unit;
    const scale = ((mix(a.h, b.h, t) * unit) / phone.height) * (1 + arc * 0.12);

    const k = warmingUp ? 1 : phoneIntro.t;
    look.x += (pointer.x - look.x) * 0.05;
    look.y += (pointer.y - look.y) * 0.05;
    const float = Math.sin(time * 1.1) * 0.045 * scale;

    phone.pivot.position.set(x, y + float - (1 - k) * visibleHeight * 0.85, 0);
    phone.pivot.scale.setScalar(scale * (0.7 + 0.3 * k));
    phone.pivot.rotation.set(
      mix(a.pose[0], b.pose[0], t) +
        arc * 0.3 +
        look.y * 0.22 +
        Math.sin(time * 0.7) * 0.02,
      mix(a.pose[1], b.pose[1], t) + look.x * 0.38 - (1 - k) * Math.PI * 0.65,
      mix(a.pose[2], b.pose[2], t) * (0.4 + 0.6 * k),
    );
    phone.bounce.position.set(x + 0.2 * scale, y - 3.2 * scale, 1.8);

    const onScreen =
      Math.abs(y) < visibleHeight * 0.5 + phone.height * scale * 0.6;
    if (onScreen) {
      phone.render();
      drawn = true;
    } else if (drawn) {
      phone.clear();
      drawn = false;
    }
  };

  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(document.body);
  ScrollTrigger.addEventListener("refresh", measure);
  window.addEventListener("pointermove", onPointer, { passive: true });
  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    resize.disconnect();
    ScrollTrigger.removeEventListener("refresh", measure);
    window.removeEventListener("pointermove", onPointer);
  };
}

export function PhoneStage() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const media = gsap.matchMedia();
    media.add(GL_QUERY, () => {
      if (!glEligible() || phoneIntro.fallback) return;
      let alive = true;
      let stop = () => {};
      let phone: PhoneScene | null = null;
      const dispose = () => {
        alive = false;
        window.clearTimeout(deadline);
        root.classList.remove("gl-on");
        stop();
        phone?.dispose();
        phone = null;
      };
      const fail = () => {
        if (!alive) return;
        dispose();
        settleGl(false);
      };
      const deadline = window.setTimeout(fail, 9000);

      import("@/components/motion/pixel-phone-canvas").then(
        ({ createPhoneScene }) => {
          if (!alive) return;
          if (phoneIntro.fallback) return fail();
          phone = createPhoneScene({
            onReady: () => {
              window.clearTimeout(deadline);
              root.classList.add("gl-on");
              settleGl(true);
            },
            onUnavailable: fail,
          });
          if (!phone) return fail();
          host.current?.appendChild(phone.canvas);
          stop = drive(phone, fail);
        },
        fail,
      );

      return dispose;
    });
    return () => media.revert();
  }, []);

  return <div ref={host} className="phone-stage" aria-hidden="true" />;
}
