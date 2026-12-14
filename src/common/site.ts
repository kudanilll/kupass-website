/** Desktops that get the Three.js phone. */
export const GL_QUERY =
  "(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export const MOBILE_LAYOUT_QUERY =
  "(max-width: 700px), (max-height: 539px) and (pointer: coarse)";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");
