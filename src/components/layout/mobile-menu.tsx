"use client";

import type { navigation } from "@/data/site";
import type { CSSProperties } from "react";
import { MOBILE_LAYOUT_QUERY } from "@/common/site";
import { useEffect, useRef, useState } from "react";

export function MobileMenu({ copy }: { copy: typeof navigation }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia(MOBILE_LAYOUT_QUERY);
    const closeOnResize = () => setOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        setOpen(false);
    };
    mobile.addEventListener("change", closeOnResize);
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      mobile.removeEventListener("change", closeOnResize);
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <div className="mobile-menu" ref={menu}>
      <button
        type="button"
        className="mobile-menu__toggle"
        ref={toggle}
        aria-label={open ? copy.close : copy.open}
        aria-controls="mobile-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="mobile-menu__labels" aria-hidden="true">
          <span>{copy.open}</span>
          <span>{copy.close}</span>
        </span>
      </button>
      <nav
        id="mobile-nav"
        className="mobile-menu__panel"
        aria-label="Sections"
        inert={!open}
      >
        {[...copy.sections, { href: "#download", label: copy.download }].map(
          ({ href, label }, index) => (
            <a
              key={href}
              href={href}
              data-nav
              onClick={() => setOpen(false)}
              style={{ "--menu-order": index } as CSSProperties}
            >
              {label}
            </a>
          ),
        )}
      </nav>
    </div>
  );
}
