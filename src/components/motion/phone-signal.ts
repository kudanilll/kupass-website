// Shared between the loader and intro (motion.tsx) and the 3D stage (phone-stage.tsx).

import { GL_QUERY } from "@/common/site";
import { gsap } from "@/lib/gsap";

/** Three.js only loads on desktops with a fine pointer, motion allowed and no Save-Data. */
export function glEligible() {
  if (typeof window === "undefined") return false;
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return !connection?.saveData && window.matchMedia(GL_QUERY).matches;
}

let settle: (ok: boolean) => void = () => {};
/** Resolves once the first textured 3D frame is drawn (true) or 3D is off (false). */
export const glReady = new Promise<boolean>((resolve) => {
  settle = resolve;
});
export const settleGl = (ok: boolean) => settle(ok);

/** 0 → 1 while the 3D phone flies in. It starts below the fold, out of sight. */
export const phoneIntro = { t: 0 };
const cues = { hero: false, gl: false };
/**
 * The 3D phone flies in only once the hero is showing and the scene is drawn,
 * whichever comes last, so it never overlaps the screenshot fallback.
 */
export function cuePhone(part: keyof typeof cues) {
  cues[part] = true;
  if (cues.hero && cues.gl)
    gsap.to(phoneIntro, {
      t: 1,
      duration: 2,
      ease: "expo.out",
      overwrite: true,
    });
}
