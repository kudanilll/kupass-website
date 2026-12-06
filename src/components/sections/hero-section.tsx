import type { release as kupassRelease } from "@/data/site";
import { FillButton, Icon, PhoneSlot } from "@/components/ui/site-ui";

export function HeroSection({ release }: { release: typeof kupassRelease }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-dome" aria-hidden="true" />
      <h1 id="hero-title" className="hero-title">
        <span className="hero-words" aria-hidden="true">
          <span className="hero-word hero-word--a">Stay</span>{" "}
          <span className="hero-word hero-word--b">secure</span>
        </span>
        <span className="sr-only">
          Stay secure with Kupass, the offline password manager for Android
        </span>
      </h1>
      <PhoneSlot name="hero" tilt={-16} priority />
      <div className="hero-foot">
        <p className="hero-meta" data-intro>
          Android 8.1+
          <br />
          {release.version}
        </p>
        <div className="hero-cta" data-intro>
          <FillButton href={release.apk}>Download Kupass</FillButton>
          <p className="hero-caption">
            Free, open-source password manager for Android. Your encrypted vault
            stays on your phone.
          </p>
        </div>
        <a className="hero-scroll" href="#idea" data-intro>
          Scroll <Icon name="down" size={16} />
        </a>
      </div>
    </section>
  );
}
