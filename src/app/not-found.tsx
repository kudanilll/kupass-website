import type { Metadata } from "next";
import { ButtonMotion } from "@/components/motion/button-motion";
import { FillButton } from "@/components/ui/site-ui";

export const metadata: Metadata = { title: "Page not found · Kupass" };

export default function NotFound() {
  return (
    <main className="not-found" id="main">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h1>This page isn&apos;t in the vault</h1>
      <p>
        The link may be old, or the page moved. Everything Kupass has to say is
        on the home page.
      </p>
      <FillButton href="/" icon="arrow" tone="deep">
        Back to Kupass
      </FillButton>
      <ButtonMotion />
    </main>
  );
}
