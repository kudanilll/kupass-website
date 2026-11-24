import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

export const project = "https://github.com/kudanilll/kupass";
const version = "v3.1.0-beta.2";
const apkName = `kupass-${version}.apk`;
export const release = {
  version,
  apkName,
  size: "3.7 MB",
  notes: `${project}/releases/tag/${version}`,
  all: `${project}/releases`,
  apk: `${project}/releases/download/${version}/${apkName}`,
  checksum: `${project}/releases/download/${version}/${apkName}.sha256`,
};

const icons = {
  download: "M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4",
  external: "M7 17 17 7M8 7h9v9",
  down: "M12 4v15m-5-5 5 5 5-5",
  lock: "M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm6 4v3",
  check: "m5 12 4 4L19 6",
  finger: "M5 10a7 7 0 0 1 14 0v2M8 19a16 16 0 0 0 2-8 2 2 0 1 1 4 0c0 4-1 7-2 9M5 15c.5-1 .8-2 .8-4m11.8 4a19 19 0 0 1-1.6 5",
  file: "M7 3h7l4 4v14H6V3h1Zm7 0v5h4m-8 5h4m-4 4h4",
  plus: "M12 5v14M5 12h14",
  copy: "M9 9h10v11H9zM5 15V4h10",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  wifiOff: "M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 12.6a10 10 0 0 1 4.2-2.4m5.6 0A10 10 0 0 1 19 12.6M2 8.8a15 15 0 0 1 4.5-2.9m4-.9a15 15 0 0 1 11.5 3.8M12 20h.01",
  shield: "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  eyeOff: "M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4 9.5 6a12 12 0 0 1-2.8 3.6M6.6 6.6C4.5 8 3 10 2.5 12c1 2 4.5 6 9.5 6 1.6 0 3-.4 4.3-1M9.9 9.9a3 3 0 0 0 4.2 4.2",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16",
  sun: "M12 4V2m0 20v-2m8-8h2M2 12h2m13.7-5.7 1.4-1.4M4.9 19.1l1.4-1.4m0-11.4L4.9 4.9m14.2 14.2-1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z",
};
export type IconName = keyof typeof icons;

export function Icon({ name, className, size = 20 }: { name: IconName; className?: string; size?: number }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {/* pathLength lets CSS redraw any icon with one dash value (the bento hover). */}
      <path d={icons[name]} pathLength={100} />
    </svg>
  );
}

// Which way each icon travels when it rolls out.
const rollDirection: Partial<Record<IconName, string>> = { arrow: "right", external: "up-right" };

/** Two copies of an icon: on hover the first slides out and the second slides in from the other side. */
export function RollIcon({ name, size }: { name: IconName; size?: number }) {
  return (
    <span className="roll-icon" data-dir={rollDirection[name] ?? "down"}>
      <Icon name={name} size={size} />
      <Icon name={name} size={size} />
    </span>
  );
}

export function KupassMark({ size = 32 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" width={size} height={size} className="mark">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M10 12h4v2h3v-2h4v2h3v4h-3v2h-4v-2h-3v2h-4v-2H8v-4h2z" fill="var(--mark-cutout, #f7faee)" />
      <path d="M11.5 15.8h1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Primary CTA. The fill floods from the pointer's side (see motion.tsx); CSS covers touch and keyboard. */
export function FillButton({ href, children, icon = "download", tone = "light", className = "" }: {
  href: string; children: ReactNode; icon?: IconName; tone?: "light" | "deep"; className?: string;
}) {
  return (
    <a className={`btn btn--${tone} ${className}`} href={href} data-fill>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label">{children}</span>
      <span className="btn__icon"><RollIcon name={icon} /></span>
    </a>
  );
}

/**
 * A place in the layout the phone belongs to. Without WebGL it shows the real
 * screenshot in a CSS frame; with WebGL the 3D phone docks here instead.
 */
export function PhoneSlot({ name, tilt = 0, priority = false, className = "" }: {
  name: "hero" | "idea" | "dock" | "privacy" | "download"; tilt?: number; priority?: boolean; className?: string;
}) {
  return (
    <div className={`phone-slot phone-slot--${name} ${className}`} data-phone-slot={name} style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
      <div className="phone">
        <Image
          src="/kupass-screen.webp"
          alt={priority ? "Kupass on Android: the vault list with Facebook, Google, Instagram and Netflix sign-ins" : ""}
          width={640}
          height={1428}
          unoptimized
          loading="eager" // same file in every slot, so one request either way
          fetchPriority={priority ? "high" : "auto"}
          data-hero-shot={priority || undefined}
        />
      </div>
    </div>
  );
}
