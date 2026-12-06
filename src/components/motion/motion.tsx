"use client";

import {
  cuePhone,
  glEligible,
  glReady,
} from "@/components/motion/phone-signal";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import Lenis from "lenis";
import { useEffect } from "react";

const wait = (seconds: number) =>
  new Promise<void>((resolve) => {
    gsap.delayedCall(seconds, resolve);
  });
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

/** The hero arrives: letters rise, the dome breathes in, the phone flies up and turns. */
function heroIntro() {
  const words = all<HTMLElement>(".hero-word").map(
    (el) =>
      new SplitText(el, {
        type: "chars",
        charsClass: "char",
        mask: "chars",
        aria: "none",
      }),
  );
  const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
  tl.from(
    words.flatMap((s) => s.chars),
    { yPercent: 118, duration: 1.35, stagger: 0.035 },
    0,
  )
    .from(
      ".hero-dome",
      { scale: 1.3, yPercent: 12, autoAlpha: 0, duration: 1.8 },
      0,
    )
    .add(() => cuePhone("hero"), 0.1)
    // opacity, not autoAlpha: CSS hides the screenshot with visibility once the 3D phone is drawn.
    .from(
      ".phone-slot--hero .phone",
      { yPercent: 70, rotation: 24, opacity: 0, duration: 1.6 },
      0.15,
    )
    .fromTo(
      ".site-header [data-intro]",
      { yPercent: -160 },
      { yPercent: 0, duration: 1.1, stagger: 0.06 },
      0.5,
    )
    .fromTo(
      ".hero [data-intro]",
      { y: 28, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08 },
      0.6,
    );
  return tl;
}

/** A password field fills with dots as fonts, the screenshot and the 3D scene arrive. */
function runLoader(
  loader: HTMLElement,
  intro: gsap.core.Timeline,
  lenis: Lenis | null,
  alive: () => boolean,
) {
  const dots = all<HTMLElement>(".loader-dot", loader);
  const count = loader.querySelector<HTMLElement>("[data-loader-count]");
  const field = loader.querySelector(".loader-field");
  const shot = document.querySelector<HTMLImageElement>("[data-hero-shot]");
  lenis?.stop();

  const state = { p: 0 };
  const draw = () => {
    if (count)
      count.textContent = String(Math.round(state.p * 100)).padStart(3, "0");
    const lit = Math.round(state.p * dots.length);
    for (const [i, dot] of dots.entries()) dot.classList.toggle("on", i < lit);
  };
  const tasks: Promise<unknown>[] = [
    document.fonts.ready,
    shot?.decode().catch(() => {}) ?? Promise.resolve(),
  ];
  if (glEligible()) tasks.push(glReady);
  let done = 0;
  for (const task of tasks) {
    const advance = () => {
      done++;
      if (alive())
        gsap.to(state, {
          p: (done / tasks.length) * 0.94,
          duration: 0.6,
          ease: "power2.out",
          onUpdate: draw,
          overwrite: true,
        });
    };
    void task.then(advance, advance);
  }

  const exit = () => {
    const gap = dots.length > 1 ? dots[1].offsetLeft - dots[0].offsetLeft : 0;
    gsap
      .timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          gsap.set(loader, { display: "none" });
          lenis?.start();
          try {
            sessionStorage.setItem("kp-intro", "1");
          } catch {
            /* private mode */
          }
        },
      })
      .to(dots, {
        x: (i) => ((dots.length - 1) / 2 - i) * gap,
        scale: 0,
        duration: 0.4,
        ease: "power3.in",
        stagger: { each: 0.015, from: "edges" },
      })
      .add(() => field?.classList.add("is-open"), 0.25)
      .fromTo(
        ".loader-check",
        { scale: 0, rotation: -90 },
        { scale: 1, rotation: 0, duration: 0.45 },
        0.25,
      )
      .to(
        ".loader-ui",
        { yPercent: -10, autoAlpha: 0, duration: 0.45, ease: "power3.in" },
        0.7,
      )
      .to(
        ".loader-door--top",
        { yPercent: -100, duration: 1.1, ease: "power4.inOut" },
        0.8,
      )
      .to(
        ".loader-door--bottom",
        { yPercent: 100, duration: 1.1, ease: "power4.inOut" },
        0.8,
      )
      .add(() => {
        intro.play();
      }, 1);
  };

  // Capped: the screenshot phone covers for a slow 3D load and swaps in when it's ready.
  Promise.all([
    Promise.race([Promise.allSettled(tasks), wait(1.5)]),
    wait(0.8),
  ]).then(() => {
    if (alive())
      gsap.to(state, {
        p: 1,
        duration: 0.3,
        ease: "power2.inOut",
        onUpdate: draw,
        overwrite: true,
        onComplete: exit,
      });
  });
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

function scrollScenes() {
  const ease = "expo.out";

  // Hero: the two words part and the dome swells as the phone leaves.
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(".hero-word--a", { xPercent: -14, ease: "none" }, 0)
    .to(".hero-word--b", { xPercent: 10, ease: "none" }, 0)
    .to(".hero-words", { autoAlpha: 0.2, ease: "none" }, 0)
    .to(".hero-dome", { scale: 1.2, yPercent: 8, ease: "none" }, 0)
    .to(".hero-foot", { y: -60, autoAlpha: 0, ease: "none" }, 0);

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

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = heroIntro();
      const loader = document.getElementById("loader");
      if (loader && getComputedStyle(loader).display !== "none")
        runLoader(loader, intro, scroll.lenis, () => alive);
      else intro.play();
      scrollScenes();
      cardLoops();
    });
    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const a = buttonFill();
        const b = cardTilt();
        return () => {
          a();
          b();
        };
      },
    );
    // Initial states are set above, so the CSS guard can go without a flash.
    root.classList.add("intro-ready");

    // Layout changes that ScrollTrigger can't see: fonts, FAQ answers opening.
    let pending = 0;
    const refresh = () => {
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
