import type { campaign, release as kupassRelease } from "@/data/site";
import { FillButton, Icon, PhoneSlot } from "@/components/ui/site-ui";

export function HeroSection({
  copy,
  release,
}: {
  copy: typeof campaign;
  release: typeof kupassRelease;
}) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-dome" aria-hidden="true" />
      <h1 id="hero-title" className="hero-title">
        <span className="hero-words" aria-hidden="true">
          <span className="hero-word hero-word--a">{copy.headline[0]}</span>{" "}
          <span className="hero-word hero-word--b">{copy.headline[1]}</span>
        </span>
        <span className="sr-only">{copy.accessibleHeadline}</span>
      </h1>
      <PhoneSlot name="hero" tilt={-16} priority />
      <div className="hero-foot">
        <p className="hero-meta" data-intro>
          {copy.android}
          <br />
          {release.version}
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
        <a className="hero-scroll" href="#idea" data-intro>
          {copy.scroll} <Icon name="down" size={16} />
        </a>
      </div>
    </section>
  );
}
