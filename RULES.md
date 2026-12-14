# Project rules

Type is `client` for the kit's purposes. This is the official Kupass product site.

| Rule | Kupass convention |
| ---- | ----------------- |
| Q-DOCS-2 | `DESIGN.md` contains the brief and design for this existing site. |
| Q-BRAND-2, Q-BRAND-3 | Keep Kupass branding and footer. |
| S-STACK-4, S-LAYOUT-3, S-CMS-1 to S-CMS-3, Q-SEC-8 | Kupass is a static site with no CMS, database or write endpoints. |
| Q-HOST-1 | Deploy through the existing Vercel project. Docker is available for self-hosting. |
| Q-IMG-1, Q-IMG-3, S-LAYOUT-6 | Preserve the existing public asset URLs for the logo and phone preview. |
| Q-COPY-1, S-CODE-5, S-DATA-1, S-UI-1 to S-UI-5 | Keep the existing Kupass copy, CSS, icons and components. Use kit conventions for new work where they fit the design. |
| S-MOTION-2 to S-MOTION-6 | Keep Kupass's GSAP intro, Lenis scrolling and Three.js phone with its screenshot fallback. |
| Q-ERR-1 | Use the existing branded 404. |

The first-paint script in `src/app/layout.tsx` sets the starting layout for the home intro. Keep dynamic input out of this script.
