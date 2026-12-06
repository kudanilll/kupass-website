import type { Metadata } from "next";
import { FillButton, KupassMark } from "@/components/ui/site-ui";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found · Kupass" };

export default function NotFound() {
  return (
    <main className="not-found" id="main">
      <div className="hero-dome" aria-hidden="true" />
      <Link className="brand pill" href="/" transitionTypes={["page"]}>
        <KupassMark size={26} />
        <span>kupass</span>
      </Link>
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h1>This page isn&apos;t in the vault.</h1>
      <p>
        The link may be old, or the page moved. Everything Kupass has to say is
        on the home page.
      </p>
      <FillButton href="/" icon="arrow">
        Back to Kupass
      </FillButton>
    </main>
  );
}
