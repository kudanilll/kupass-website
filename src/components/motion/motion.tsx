"use client";

import { playHeroIntro } from "@/components/motion/hero-intro";
import { glEligible } from "@/components/motion/phone-signal";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import Lenis from "lenis";
import { useEffect } from "react";

const all = <T extends Element>(
  selector: string,
  root: ParentNode = document,
) => Array.from(root.querySelectorAll<T>(selector));

/** Lenis on the GSAP clock, plus in-page links that also move focus. */
function smoothScroll(reduce: boolean) {
  const lenis = reduce ? null : new Lenis({ autoRaf: false, lerp: 0.1 });
  const raf = (time: number) => lenis?.raf(time * 1000);
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
  }

  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest?.<HTMLAnchorElement>(
      'a[href^="#"]',
    );
    if (
      !link ||
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const id = link.hash.slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(id === "top" ? 0 : target, { duration: 1.4 });
    else target.scrollIntoView();
    history.pushState(null, "", `#${id}`);
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  document.addEventListener("click", onClick);

  return {
    lenis,
    stop() {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis?.destroy();
    },
  };
}

/** Primary buttons: the fill floods in from the side the pointer enters. */
function buttonFill() {
  const off: (() => void)[] = [];
  all<HTMLElement>("[data-fill]").forEach((btn) => {
    const fill = btn.querySelector<HTMLElement>(".btn__fill");
    if (!fill) return;
    const at = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      return `${e.clientX - r.left}px ${e.clientY - r.top}px`;
    };
    let closed = true;
    const open = (from: string) => {
      if (closed) gsap.set(fill, { clipPath: `circle(0% at ${from})` });
      closed = false;
      btn.classList.add("is-filled");
      gsap.to(fill, {
        clipPath: `circle(150% at ${from})`,
        duration: 0.6,
        ease: "power3.out",
        overwrite: true,
      });
    };
    const close = (from: string) => {
      btn.classList.remove("is-filled");
      gsap.to(fill, {
        clipPath: `circle(0% at ${from})`,
        duration: 0.5,
        ease: "power3.out",
        overwrite: true,
        onComplete: () => {
          closed = true;
        },
      });
    };
    const enter = (e: PointerEvent) => open(at(e));
    const leave = (e: PointerEvent) => close(at(e));
    const focus = () => btn.matches(":focus-visible") && open("50% 50%");
    const blur = () => close("50% 50%");
    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    btn.addEventListener("focus", focus);
    btn.addEventListener("blur", blur);
    off.push(() => {
      btn.removeEventListener("pointerenter", enter);
      btn.removeEventListener("pointerleave", leave);
      btn.removeEventListener("focus", focus);
      btn.removeEventListener("blur", blur);
    });
  });
  return () => {
    for (const cleanup of off) cleanup();
  };
}

/** Bento cards lean toward the pointer, with a glare that follows it. */
function cardTilt() {
  const off: (() => void)[] = [];
  all<HTMLElement>(".bento .card").forEach((card) => {
    if (card.closest(".cell--dock")) return; // the 3D phone docks here; keep it level
    gsap.set(card, { transformPerspective: 900 });
    const rx = gsap.quickTo(card, "rotationX", {
      duration: 0.6,
      ease: "power3.out",
    });
    const ry = gsap.quickTo(card, "rotationY", {
      duration: 0.6,
      ease: "power3.out",
    });
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      rx((0.5 - y) * 7);
      ry((x - 0.5) * 9);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    off.push(() => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
    });
  });
  return () => {
    for (const cleanup of off) cleanup();
  };
}

/** Loops that only run while their card is on screen. */
function cardLoops() {
  const codes = all<HTMLElement>(".cipher code");
  if (codes.length) {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4, paused: true });
    for (const [i, code] of codes.entries()) {
      tl.to(
        code,
        {
          duration: 1,
          scrambleText: {
            text: code.dataset.cipher ?? "",
            chars:
              "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789+/=",
            speed: 0.5,
          },
        },
        0.5 + i * 0.14,
      );
    }
    for (const [i, code] of codes.entries()) {
      tl.to(
        code,
        {
          duration: 1,
          scrambleText: {
            text: code.dataset.plain ?? "",
            chars: "lowerCase",
            speed: 0.5,
          },
        },
        3.4 + i * 0.14,
      );
    }
    ScrollTrigger.create({
      trigger: ".cell--cipher",
      start: "top bottom",
      end: "bottom top",
      onToggle: (s) => (s.isActive ? tl.play() : tl.pause()),
    });
  }

  const ring = document.querySelector<SVGCircleElement>("[data-ring]");
  const left = document.querySelector<HTMLElement>("[data-countdown]");
  if (ring && left) {
    const length = ring.getTotalLength();
    const clock = { s: 45 };
    gsap.set(ring, { strokeDasharray: length, strokeDashoffset: 0 });
    const tween = gsap.to(clock, {
      s: 0,
      duration: 45,
      ease: "none",
      repeat: -1,
      paused: true,
      onUpdate: () => {
        left.textContent = String(Math.ceil(clock.s));
        ring.style.strokeDashoffset = String(length * (1 - clock.s / 45));
      },
    });
    ScrollTrigger.create({
      trigger: ".cell--clip",
      start: "top bottom",
      end: "bottom top",
      onToggle: (s) => (s.isActive ? tween.play() : tween.pause()),
    });
  }
}

function heroScroll() {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(".hero-word--a", { xPercent: 30, ease: "power2.out" }, 0)
    .to(".hero-word--b", { xPercent: -18, ease: "power2.out" }, 0)
    .to(".hero-dome", { scale: 1.2, yPercent: 8, ease: "none" }, 0)
    .to(".hero-foot", { y: -60, ease: "none" }, 0);
}

function heroLabelHover() {
  const cleanup = all<HTMLElement>("[data-hero-scramble]").map((text) => {
    const label = text.parentElement;
    const original = text.textContent ?? "";
    const tween = gsap.to(text, {
      paused: true,
      duration: 0.55,
      ease: "none",
      scrambleText: {
        text: original,
        chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        speed: 0.5,
      },
    });
    const play = () => tween.restart();
    label?.addEventListener("pointerenter", play);
    return () => {
      label?.removeEventListener("pointerenter", play);
      text.textContent = original;
    };
  });
  return () => {
    for (const restore of cleanup) restore();
  };
}

function scrollScenes() {
  const ease = "expo.out";

  // The idea: words light up as you read.
  const idea = document.querySelector<HTMLElement>(".idea-text");
  if (idea) {
    const colors = getComputedStyle(idea);
    const split = new SplitText(idea, {
      type: "words",
      wordsClass: "w",
      aria: "none",
    });
    gsap.fromTo(
      split.words,
      { color: colors.getPropertyValue("--primary").trim() },
      {
        color: colors.getPropertyValue("--deep").trim(),
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: idea,
          start: "top 82%",
          end: "bottom 48%",
          scrub: true,
        },
      },
    );
  }

  // Numbers count up once, from 0 to the real value.
  all<HTMLElement>("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals ?? 0);
    const value = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    gsap.to(value, {
      v: end,
      duration: 1.8,
      ease,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = value.v.toFixed(decimals);
      },
    });
  });

  // Headings rise line by line out of a mask; re-split when fonts or widths change.
  all<HTMLElement>("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.09,
          ease,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
    });
  });

  // Supporting copy settles in.
  gsap.set("[data-reveal]", { y: 36, autoAlpha: 0 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, {
        y: 0,
        autoAlpha: 1,
        duration: 1.1,
        stagger: 0.08,
        ease,
        overwrite: true,
      }),
  });

  // Bento: cells tip up from below and latch flat. The dock cell only fades, the phone is already there.
  gsap.set(".cell--dock", { autoAlpha: 0 });
  gsap.set("[data-cell]:not(.cell--dock)", {
    autoAlpha: 0,
    y: 90,
    rotationX: -16,
    transformPerspective: 1400,
    transformOrigin: "50% 0%",
  });
  ScrollTrigger.batch("[data-cell]", {
    start: "top 92%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, {
        autoAlpha: 1,
        y: 0,
        rotationX: 0,
        duration: 1.3,
        stagger: 0.07,
        ease,
        overwrite: true,
      }),
  });

  // Privacy: the night ground grows from a card to full bleed; the boundary ring turns with scroll.
  gsap.fromTo(
    ".privacy-bg",
    { clipPath: "inset(6% 3% 0% 3% round 48px)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      ease: "none",
      scrollTrigger: {
        trigger: ".privacy",
        start: "top bottom",
        end: "top 10%",
        scrub: true,
      },
    },
  );
  // The ledger: what stays slides toward the phone and its locks draw shut; what leaves slides away from it.
  const stays = document.querySelector(".ledger-stays");
  if (stays) {
    gsap.set("[data-stay]", { x: -48, autoAlpha: 0 });
    gsap.set("[data-leave]", { x: -80, autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: ".ledger",
      start: "top 78%",
      once: true,
      onEnter: () => {
        stays.classList.add("is-locked");
        gsap.to("[data-stay]", {
          x: 0,
          autoAlpha: 1,
          duration: 1.1,
          stagger: 0.08,
          ease,
        });
        gsap.to("[data-leave]", {
          x: 0,
          autoAlpha: 1,
          duration: 1.3,
          stagger: 0.16,
          ease,
          delay: 0.45,
        });
      },
    });
  }

  // Download panel opens up to full width as it arrives.
  gsap.from(".download-panel", {
    scale: 0.9,
    ease: "none",
    scrollTrigger: {
      trigger: ".download-panel",
      start: "top bottom",
      end: "top 25%",
      scrub: true,
    },
  });

  // Footer wordmark assembles as you reach the end.
  const mark = document.querySelector<HTMLElement>(".wordmark");
  if (mark) {
    const split = new SplitText(mark, {
      type: "chars",
      charsClass: "char",
      mask: "chars",
      aria: "none",
    });
    gsap.from(split.chars, {
      yPercent: 100,
      stagger: 0.05,
      ease: "none",
      scrollTrigger: {
        trigger: mark,
        start: "top bottom",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }

  // Without WebGL the screenshot phones turn in 3D as they pass.
  if (!glEligible()) {
    all<HTMLElement>(".phone-slot:not(.phone-slot--hero) .phone").forEach(
      (phone) => {
        gsap.fromTo(
          phone,
          { rotationY: -24, rotationX: 10, transformPerspective: 1100 },
          {
            rotationY: 18,
            rotationX: -6,
            ease: "none",
            scrollTrigger: {
              trigger: phone,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      },
    );
  }
}

/** Header steps aside on the way down, returns on the way up; the current section is marked. */
function headerState() {
  const header = document.querySelector<HTMLElement>(".site-header");
  if (header) {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) =>
        header.classList.toggle(
          "is-hidden",
          self.direction === 1 && self.scroll() > innerHeight * 0.5,
        ),
    });
    const darkSections = new Set<HTMLElement>();
    for (const section of all<HTMLElement>(".privacy, .site-footer")) {
      ScrollTrigger.create({
        trigger: section,
        start: "top 40px",
        end: "bottom 40px",
        onToggle: ({ isActive }) => {
          if (isActive) darkSections.add(section);
          else darkSections.delete(section);
          header.classList.toggle("over-dark", darkSections.size > 0);
        },
      });
    }
  }
  all<HTMLAnchorElement>("[data-nav]").forEach((link) => {
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onToggle: (s) =>
        s.isActive
          ? link.setAttribute("aria-current", "true")
          : link.removeAttribute("aria-current"),
    });
  });
  return () => header?.classList.remove("over-dark");
}

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let alive = true;
    const scroll = smoothScroll(reduce);
    const ctx = gsap.context(headerState);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", (context) => {
      if (root.dataset.heroIntro === "loading") {
        let active = true;
        let scrollSetup = 0;
        let stopIntro: (() => void) | undefined;
        // Strict Mode replays effects before the intro takes ownership of the page.
        queueMicrotask(() => {
          if (!active) return;
          context.add(() => {
            stopIntro = playHeroIntro(scroll.lenis, () => {
              context.add(heroScroll);
              // Let the settled hero paint before measuring sections below it.
              scrollSetup = window.setTimeout(() => {
                context.add(() => {
                  scrollScenes();
                  cardLoops();
                  ScrollTrigger.refresh();
                });
              }, 120);
            });
          });
        });
        return () => {
          active = false;
          window.clearTimeout(scrollSetup);
          stopIntro?.();
        };
      }
      scrollScenes();
      cardLoops();
      heroScroll();
    });
    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const labels = heroLabelHover();
        const a = buttonFill();
        const b = cardTilt();
        return () => {
          labels();
          a();
          b();
        };
      },
    );
    root.classList.add("intro-ready");
    // Layout changes that ScrollTrigger can't see: fonts, FAQ answers opening.
    let pending = 0;
    const refresh = () => {
      if (root.dataset.heroIntro) return;
      window.clearTimeout(pending);
      pending = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    document.fonts.ready.then(() => {
      if (alive) refresh();
    });
    document.addEventListener("toggle", refresh, true);

    return () => {
      alive = false;
      window.clearTimeout(pending);
      document.removeEventListener("toggle", refresh, true);
      mm.revert();
      ctx.revert();
      scroll.stop();
      root.classList.remove("intro-ready");
    };
  }, []);

  return null;
}
