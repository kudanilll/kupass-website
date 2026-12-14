import type { campaign, release as kupassRelease } from "@/data/site";
import { FillButton, PhoneSlot } from "@/components/ui/site-ui";

export function HeroSection({
  copy,
  release,
}: {
  copy: typeof campaign;
  release: typeof kupassRelease;
}) {
  return (
    <section className="hero h-svh" id="top" aria-labelledby="hero-title">
      <div className="hero-dome" aria-hidden="true" />
      <h1 id="hero-title" className="hero-title">
        <span className="hero-words" aria-hidden="true">
          <span className="hero-word hero-word--a">{copy.headline[0]}</span>{" "}
          <span className="hero-word hero-word--b">{copy.headline[1]}</span>
        </span>
        <span className="sr-only">{copy.accessibleHeadline}</span>
      </h1>
      <PhoneSlot name="hero" tilt={-16} alt={copy.phoneAlt} priority />
      <div className="hero-foot">
        <p className="hero-meta" data-intro>
          <span className="sr-only">{release.version}</span>
          <span aria-hidden="true" data-hero-scramble>
            {release.version}
          </span>
        </p>
        <div className="hero-cta" data-intro>
          <div className="hero-caption">
            <p className="hero-tagline">{copy.tagline}</p>
            <p>{copy.summary}</p>
          </div>
          <FillButton href={release.apk} tone="deep">
            {copy.download}
          </FillButton>
        </div>
        <a className="hero-license" href={copy.license.url} data-intro>
          <span className="sr-only">{copy.license.label}</span>
          <span aria-hidden="true" data-hero-scramble>
            {copy.license.label}
          </span>
        </a>
      </div>
    </section>
  );
}
