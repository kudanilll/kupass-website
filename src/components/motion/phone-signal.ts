import { GL_QUERY } from "@/common/site";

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

/** The phone starts docked on visits that skip the intro. A late scene keeps the screenshot. */
export const phoneIntro = { t: 1, fallback: false };
