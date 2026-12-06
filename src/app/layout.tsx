import type { Metadata, Viewport } from "next";
import { brandColors } from "@/common/brand";
import { googleSansFlex, heming } from "@/common/font";
import { GL_QUERY, siteUrl } from "@/common/site";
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

// Runs before first paint: marks JS, reduced motion, a repeat visit, and desktops that will get the 3D phone.
const boot = `(()=>{const d=document.documentElement;d.classList.add("js");try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("rm");else if(sessionStorage.getItem("kp-intro"))d.classList.add("seen");if(matchMedia(${JSON.stringify(GL_QUERY)}).matches&&!(navigator.connection&&navigator.connection.saveData))d.classList.add("gl-wait")}catch(e){}})()`;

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
