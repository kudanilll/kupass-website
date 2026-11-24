// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time; NEXT_PUBLIC_SITE_URL overrides it for a custom domain.
/** Desktops that get the Three.js phone; used before first paint and at runtime. */
export const GL_QUERY = "(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3001");
