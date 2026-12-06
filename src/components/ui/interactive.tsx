"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/ui/site-ui";
import { useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the command stays selectable */
    }
  }
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={copy}
      aria-label={label}
    >
      <Icon name={copied ? "check" : "copy"} size={16} />
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

/** The theme bento card can preview itself in the app's dark theme. */
export function ThemeCard({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <div className="card card--theme" data-theme={dark ? "dark" : "light"}>
      {children}
      <button
        type="button"
        className="theme-toggle"
        aria-pressed={dark}
        onClick={() => setDark((d) => !d)}
      >
        <Icon name={dark ? "sun" : "moon"} />
        <span className="sr-only">Preview the dark theme</span>
      </button>
    </div>
  );
}
