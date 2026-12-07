import type Lenis from "lenis";
import {
  glEligible,
  glReady,
  phoneIntro,
} from "@/components/motion/phone-signal";
import { gsap } from "@/lib/gsap";

export function playHeroIntro(lenis: Lenis | null, onComplete: () => void) {
  const root = document.documentElement;
  const title = document.querySelector<HTMLElement>(".hero-words");
  const dome = document.querySelector<HTMLElement>(".hero-dome");
  const still = document.querySelector<HTMLElement>(".phone-slot--hero .phone");
  if (!title || !dome || !still) {
    delete root.dataset.heroIntro;
    onComplete();
    return;
  }

  const words = Array.from(title.querySelectorAll<HTMLElement>(".hero-word"));
  const controls = document.querySelectorAll<HTMLElement>("[data-intro]");
  const shot = still.querySelector("img");
  const tasks: Promise<unknown>[] = [
    document.fonts.ready,
    shot?.decode() ?? Promise.resolve(),
  ];
  if (glEligible()) tasks.push(glReady);

  const context = gsap.context(() => {});
  phoneIntro.t = 0;
  lenis?.stop();
  const started = performance.now();
  let timeout = 0;
  let ready = 0;
  let filling = true;
  let stopped = false;

  const reset = () => {
    stopped = true;
    window.clearTimeout(timeout);
    document.removeEventListener("keydown", skip);
    context.revert();
    delete root.dataset.heroIntro;
    phoneIntro.t = 1;
    lenis?.start();
  };

  const finish = () => {
    if (stopped) return;
    reset();
    try {
      sessionStorage.setItem("kp-intro", "1");
    } catch {
      // The hero still works where session storage is unavailable.
    }
    onComplete();
  };

  const skip = (event: KeyboardEvent) => {
    if (event.key === "Tab" || event.key === "Escape") finish();
  };

  const open = () => {
    if (stopped) return;
    if (root.dataset.heroIntro !== "loading") {
      finish();
      return;
    }

    const centered = words.map((word) => word.getBoundingClientRect());
    root.dataset.heroIntro = "opening";
    // Move the real headline from its centered positions into the responsive hero.
    for (const [index, word] of words.entries()) {
      const from = centered[index];
      const to = word.getBoundingClientRect();
      gsap.set(word, {
        x: from.left - to.left,
        y: from.top - to.top,
        scale: from.width / to.width,
        transformOrigin: "top left",
      });
    }
    gsap.set(dome, { opacity: 0, scale: 0.82 });
    gsap.set(still, {
      opacity: 0,
      y: innerHeight - still.getBoundingClientRect().top + 24,
    });
    gsap.set(controls, { autoAlpha: 0, y: 14 });

    gsap
      .timeline({ defaults: { ease: "power3.out" }, onComplete: finish })
      .to(words, { x: 0, y: 0, scale: 1, duration: 0.64, ease: "power3.inOut" })
      .to(dome, { opacity: 1, scale: 1, duration: 0.36 })
      .addLabel("phone")
      .call(
        () => {
          // Keep a late WebGL frame from replacing a screenshot in mid-flight.
          root.dataset.heroIntro = root.classList.contains("gl-on")
            ? "phone"
            : "fallback";
        },
        [],
        "phone",
      )
      .to(phoneIntro, { t: 1, duration: 0.92 }, "phone")
      .to(still, { y: 0, opacity: 1, duration: 0.92 }, "phone")
      .to(controls, { y: 0, autoAlpha: 1, duration: 0.38, stagger: 0.045 });
  };

  const finishFill = () => {
    if (stopped || !filling) return;
    filling = false;
    context.add(() => {
      gsap.to(title, {
        "--intro-fill": "100%",
        duration: 0.24,
        overwrite: true,
        onComplete: () => context.add(open),
      });
    });
  };

  document.addEventListener("keydown", skip);
  timeout = window.setTimeout(finishFill, 1500);
  for (const task of tasks) {
    const advance = () => {
      if (stopped || !filling) return;
      ready++;
      context.add(() => {
        gsap.to(title, {
          "--intro-fill": `${(ready / tasks.length) * 88}%`,
          duration: 0.32,
          overwrite: true,
        });
      });
      if (ready === tasks.length) {
        window.clearTimeout(timeout);
        timeout = window.setTimeout(
          finishFill,
          Math.max(0, 420 - (performance.now() - started)),
        );
      }
    };
    void task.then(advance, advance);
  }

  return reset;
}
