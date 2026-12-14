import type { Metadata, Viewport } from "next";
import { brandColors } from "@/common/brand";
import { googleSansFlex, heming } from "@/common/font";
import { MOBILE_LAYOUT_QUERY, siteUrl } from "@/common/site";
import "@/common/globals.css";

const title = "Kupass: the offline password manager for Android";
const description =
  "Kupass is a free, open-source password manager for Android. Your vault stays on your phone, encrypted with AES-GCM, with no account and no cloud sync.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Kupass",
  alternates: { canonical: "/" },
  icons: { icon: "/kupass-icon.svg" },
  openGraph: {
    title,
    description,
    siteName: "Kupass",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: brandColors.surface };

// Set the starting layout before paint and restore the hero if hydration stalls.
const boot = `(()=>{
  const root = document.documentElement;
  try {
    if (location.pathname !== "/" || location.hash || scrollY ||
        matchMedia(${JSON.stringify(MOBILE_LAYOUT_QUERY)}).matches ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem("kp-intro")) return;
    root.dataset.heroIntro = "loading";
    setTimeout(() => {
      if (root.dataset.heroIntro === "loading") delete root.dataset.heroIntro;
    }, 5000);
  } catch {}
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${googleSansFlex.variable} ${heming.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script>{boot}</script>
      </head>
      <body>{children}</body>
    </html>
  );
}
