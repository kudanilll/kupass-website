import localFont from "next/font/local";

const googleSansFlex = localFont({
  src: "./fonts/googlesansflex.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-google-sans-flex",
});

const heming = localFont({
  src: "./fonts/heming.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  variable: "--font-heming",
});

export { googleSansFlex, heming };
