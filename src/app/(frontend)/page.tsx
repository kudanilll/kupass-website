import type { CSSProperties } from "react";
import { siteUrl } from "@/common/site";
import { Motion } from "@/components/motion/motion";
import { PhoneStage } from "@/components/motion/phone-stage";
import { HeroSection } from "@/components/sections/hero-section";
import { Preloader } from "@/components/sections/preloader";
import { CopyButton, ThemeCard } from "@/components/ui/interactive";
import {
  FillButton,
  Icon,
  KupassMark,
  PhoneSlot,
  RollIcon,
} from "@/components/ui/site-ui";
import { project, release } from "@/data/site";

const security = `${project}/blob/master/SECURITY.md`;

// Demo entry shown in the encryption card; the ciphertext is illustrative.
const cipherRows = [
  { label: "Site", plain: "github.com", cipher: "q9Fv+2LxTa0=" },
  { label: "Username", plain: "ana@hey.com", cipher: "Zk3pW8sQ1rUy" },
  { label: "Password", plain: "correct-horse-42", cipher: "mE7/aK0tVb4N2w==" },
  { label: "Note", plain: "2FA codes in drawer", cipher: "R1cX9oPq+JdL3sT0" },
];

const stays = ["Passwords", "Usernames", "Notes", "Full URLs", "Vault key"];

const questions = [
  {
    question: "How do I install Kupass?",
    answer: (
      <>
        Download the APK on your Android phone and open the file. If Android
        asks, allow installs from the browser or file manager you used, then go
        back to the installer. You can turn that permission off afterwards.
      </>
    ),
  },
  {
    question: "Does Kupass need an internet connection?",
    answer: (
      <>
        No. The vault opens and works offline. Kupass only goes online to fetch
        site icons and to check for updates; the{" "}
        <a className="link" href={`${project}#privacy`}>
          privacy notes
        </a>{" "}
        list exactly what is sent.
      </>
    ),
  },
  {
    question: "Can I move my vault to another phone?",
    answer: (
      <>
        Yes. Export a password-protected <code>.kupass</code> backup, move the
        file to the new phone, and import it in Kupass with the password you
        chose.
      </>
    ),
  },
  {
    question: "Is Kupass available for iPhone or desktop?",
    answer: <>Not yet. Kupass runs on Android 8.1 and newer.</>,
  },
  {
    question: "Is Kupass free?",
    answer: (
      <>
        Yes. It is free and open source under GPL-3.0. If it helps you, you can{" "}
        <a className="link" href="https://www.buymeacoffee.com/kudanil">
          buy the developer a coffee
        </a>
        .
      </>
    ),
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kupass",
  url: siteUrl,
  applicationCategory: "SecurityApplication",
  operatingSystem: "Android 8.1+",
  softwareVersion: release.version,
  fileSize: release.size,
  downloadUrl: release.apk,
  license: "https://www.gnu.org/licenses/gpl-3.0.html",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "Kupass is an offline, open-source password manager for Android. Your vault stays on your phone, encrypted with AES-GCM.",
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader />
      <header className="site-header">
        <a
          className="brand pill"
          href="#top"
          data-intro
          aria-label="Kupass, back to top"
        >
          <KupassMark size={26} />
          <span>kupass</span>
        </a>
        <nav className="nav pill" aria-label="Sections" data-intro>
          <a href="#features" data-nav>
            Features
          </a>
          <a href="#privacy" data-nav>
            Privacy
          </a>
          <a href="#faq" data-nav>
            FAQ
          </a>
        </nav>
        <span className="header-cta" data-intro>
          <FillButton
            href="#download"
            icon="down"
            tone="deep"
            className="btn--small"
          >
            Get the app
          </FillButton>
        </span>
      </header>

      <main id="main" tabIndex={-1}>
        <HeroSection release={release} />

        <section className="idea" id="idea" aria-labelledby="idea-title">
          <div className="shell idea-grid">
            <div className="idea-copy">
              <h2 id="idea-title" className="idea-text">
                Kupass keeps your passwords on the phone in your hand. There is
                no account to make, and no cloud you have to trust.
              </h2>
              <dl className="stats">
                <div>
                  <dt>Copied passwords leave the clipboard</dt>
                  <dd>
                    <span data-count="45">45</span>
                    <small>s</small>
                  </dd>
                </div>
                <div>
                  <dt>The whole app, ready to install</dt>
                  <dd>
                    <span data-count="3.7" data-decimals="1">
                      3.7
                    </span>
                    <small>MB</small>
                  </dd>
                </div>
                <div>
                  <dt>Accounts, analytics or crash reports</dt>
                  <dd>
                    <span data-count="0">0</span>
                  </dd>
                </div>
              </dl>
            </div>
            <PhoneSlot name="idea" tilt={9} />
          </div>
        </section>

        <section
          className="features shell"
          id="features"
          aria-labelledby="features-title"
        >
          <div className="section-head">
            <h2 id="features-title" className="display" data-split>
              Small app.
              <br />
              Serious lock.
            </h2>
            <p data-reveal>
              Everything here ships in the {release.size} beta for Android 8.1
              and newer.
            </p>
          </div>

          <div className="bento">
            <article className="cell cell--dock" data-cell>
              <div className="card card--mint">
                <div className="card-copy">
                  <h3>Your phone is the vault.</h3>
                  <p>
                    Entries live in an encrypted database on your device, with
                    the key held by the Android Keystore. It all opens offline.
                  </p>
                </div>
                <PhoneSlot name="dock" tilt={-4} />
              </div>
            </article>

            <article className="cell cell--cipher" data-cell>
              <div className="card card--night">
                <div className="cipher" aria-hidden="true">
                  {cipherRows.map((row) => (
                    <div className="cipher-row" key={row.label}>
                      <span>{row.label}</span>
                      <code data-plain={row.plain} data-cipher={row.cipher}>
                        {row.plain}
                      </code>
                    </div>
                  ))}
                </div>
                <div className="card-copy">
                  <h3>AES-GCM on every field.</h3>
                  <p>
                    Site name, username, password, URL and notes are each
                    encrypted, not only the password.
                  </p>
                </div>
              </div>
            </article>

            <article className="cell cell--unlock" data-cell>
              <div className="card card--white">
                <div className="art unlock-art" aria-hidden="true">
                  <Icon name="finger" size={56} />
                  <span className="scan" />
                </div>
                <div className="card-copy">
                  <h3>Unlock with you.</h3>
                  <p>
                    Fingerprint, face or screen lock before a saved account
                    opens.
                  </p>
                </div>
              </div>
            </article>

            <article className="cell cell--clip" data-cell>
              <div className="card card--lime">
                <div className="art clip-art" aria-hidden="true">
                  <svg aria-hidden="true" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" className="ring-bg" />
                    <circle cx="60" cy="60" r="52" className="ring" data-ring />
                  </svg>
                  <b data-countdown>45</b>
                </div>
                <div className="card-copy">
                  <h3>Copied, then gone.</h3>
                  <p>
                    A copied password is cleared from the clipboard after 45
                    seconds.
                  </p>
                </div>
              </div>
            </article>

            <article className="cell cell--backup" data-cell>
              <div className="card card--mint">
                <div className="art backup-art" aria-hidden="true">
                  <span className="backup-file">
                    <Icon name="file" size={22} />
                    kupass-backup<b>.kupass</b>
                  </span>
                  <span className="chips">
                    <span>PBKDF2-HMAC-SHA256</span>
                    <span>AES-256-GCM</span>
                  </span>
                </div>
                <div className="card-copy">
                  <h3>Backups that travel.</h3>
                  <p>
                    Export a password-protected .kupass file and restore it on a
                    new phone. Every export asks you to unlock first.
                  </p>
                </div>
              </div>
            </article>

            <article className="cell cell--import" data-cell>
              <div className="card card--white">
                <div className="art import-art" aria-hidden="true">
                  <span className="csv">.csv</span>
                  <RollIcon name="arrow" size={22} />
                  <KupassMark size={44} />
                </div>
                <div className="card-copy">
                  <h3>Bring your logins.</h3>
                  <p>
                    Import a Google Password Manager CSV or an older Kupass
                    backup.
                  </p>
                </div>
              </div>
            </article>

            <article className="cell cell--shield" data-cell>
              <div className="card card--deep">
                <div className="art shield-art" aria-hidden="true">
                  <span className="frame" />
                  <Icon name="eyeOff" size={44} />
                </div>
                <div className="card-copy">
                  <h3>No screenshots.</h3>
                  <p>
                    Screenshots and screen recording are blocked, and Android
                    cloud backup skips the vault.
                  </p>
                </div>
              </div>
            </article>

            <article className="cell cell--offline" data-cell>
              <div className="card card--white">
                <div className="art offline-art" aria-hidden="true">
                  <Icon name="wifiOff" size={52} />
                </div>
                <div className="card-copy">
                  <h3>Airplane mode? Fine.</h3>
                  <p>Open and search your vault with no connection at all.</p>
                </div>
              </div>
            </article>

            <article className="cell cell--theme" data-cell>
              <ThemeCard>
                <div className="art theme-art" aria-hidden="true">
                  <span className="swap">
                    <span>Vault</span>
                    <span>Brankas</span>
                  </span>
                </div>
                <div className="card-copy">
                  <h3>Your language, your colors.</h3>
                  <p>English and Indonesian. Light, dark and Material You.</p>
                </div>
              </ThemeCard>
            </article>

            <article className="cell cell--oss" data-cell>
              <a className="card card--night card--link" href={project}>
                <div className="art oss-art" aria-hidden="true">
                  GPL-3.0
                </div>
                <div className="card-copy">
                  <h3>Read every line on GitHub.</h3>
                  <p>Kotlin, Jetpack Compose and Room. Free and open source.</p>
                </div>
                <span className="card-arrow">
                  <RollIcon name="external" />
                </span>
              </a>
            </article>
          </div>
        </section>

        <section
          className="privacy"
          id="privacy"
          aria-labelledby="privacy-title"
        >
          <div className="privacy-bg" aria-hidden="true" />
          <div className="shell">
            <div className="section-head">
              <h2 id="privacy-title" className="display" data-split>
                What leaves
                <br />
                <span>your phone.</span>
              </h2>
              <p data-reveal>
                Two small requests, and neither one carries your vault.
                Everything else stays where you put it.
              </p>
            </div>

            {/* A ledger: what stays on the left, the phone in the middle, what leaves on the right. */}
            <div className="ledger">
              <div className="ledger-stays">
                <h3 className="ledger-title">Stays on your phone</h3>
                <ul>
                  {stays.map((item, i) => (
                    <li
                      key={item}
                      data-stay
                      style={{ "--i": i } as CSSProperties}
                    >
                      <span className="stay-lock" aria-hidden="true">
                        <Icon name="lock" size={20} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <PhoneSlot name="privacy" />
              <div className="ledger-leaves">
                <h3 className="ledger-title">Leaves your phone</h3>
                <ul>
                  <li data-leave>
                    <span className="packet" aria-hidden="true" />
                    <h4>A site&apos;s domain</h4>
                    <p>
                      Like <code>github.com</code>, sent to the Favget icon
                      service so the entry gets its icon. The icon is then kept
                      in an encrypted cache.
                    </p>
                  </li>
                  <li data-leave>
                    <span className="packet" aria-hidden="true" />
                    <h4>A release check</h4>
                    <p>
                      At most once an hour, Kupass asks GitHub for its list of
                      releases. The request carries nothing about you, your
                      phone or your vault.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
            <p className="privacy-foot" data-reveal>
              <a className="link" href={security}>
                Read the security model and its known limits
              </a>
            </p>
          </div>
        </section>

        <section
          className="download shell"
          id="download"
          aria-labelledby="download-title"
        >
          <div className="download-panel">
            <div className="download-copy">
              <h2 id="download-title" className="display" data-split>
                Put your passwords in your pocket.
              </h2>
              <div className="download-actions">
                <FillButton href={release.apk} tone="deep">
                  Download APK
                </FillButton>
                <p className="release-meta">
                  {release.version} · {release.size} · Android 8.1+
                </p>
              </div>
              <div className="verify">
                <p>
                  Check the file before you install it. Put the .sha256 file
                  next to the APK, then run:
                </p>
                <div className="code">
                  <code>sha256sum -c {release.apkName}.sha256</code>
                  <CopyButton
                    text={`sha256sum -c ${release.apkName}.sha256`}
                    label="Copy the checksum command"
                  />
                </div>
                <p className="release-links">
                  <a href={release.checksum}>SHA-256 file</a>
                  <a href={release.notes}>Release notes</a>
                  <a href={release.all}>All releases</a>
                </p>
              </div>
            </div>
            <PhoneSlot name="download" tilt={-11} />
          </div>
        </section>

        <section className="faq shell" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title" className="display" data-split>
            Before you install.
          </h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  <span>{question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Icon name="plus" size={18} />
                  </span>
                </summary>
                <div className="faq-answer">
                  <p>{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-top">
          <p className="footer-lede">
            Free, open source,
            <br />
            and yours to read.
          </p>
          <nav className="footer-links" aria-label="Project links">
            <a href={project}>GitHub</a>
            <a href={release.all}>Releases</a>
            <a href={security}>Security</a>
            <a href={`${project}/security/advisories/new`}>
              Report a vulnerability
            </a>
            <a href={`${project}/blob/master/LICENSE`}>License</a>
            <a href="https://www.buymeacoffee.com/kudanil">Buy me a coffee</a>
          </nav>
        </div>
        <div className="shell footer-bottom">
          <span>Open-source password manager for Android</span>
          <span>GPL-3.0</span>
          <a href="#top">
            Back to top <Icon name="down" size={14} className="flip" />
          </a>
        </div>
        <p className="wordmark" aria-hidden="true">
          kupass
        </p>
      </footer>

      <PhoneStage />
      <Motion />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized and angle brackets are escaped.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
