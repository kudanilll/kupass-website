import { expect, test } from "@playwright/test";

test("fills the centered hero words once before revealing the phone and actions", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The hero headline is static on mobile.");
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", {
      value: { saveData: true },
    });
    new MutationObserver(() => {
      const root = document.documentElement;
      const phase = root.dataset.heroIntro;
      if (!phase) return;
      const stages = root.dataset.testIntroStages?.split(",") ?? [];
      stages.push(phase);
      root.dataset.testIntroStages = stages.join(",");
      if (phase === "fallback") {
        const dome = document.querySelector(".hero-dome");
        const action = document.querySelector(".hero-cta");
        if (dome && action) {
          root.dataset.testPhoneReveal = `${getComputedStyle(dome).opacity},${getComputedStyle(action).opacity}`;
        }
      }
    }).observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-hero-intro"],
    });
  });

  const scripts = Promise.withResolvers<void>();
  await page.route("**/_next/static/chunks/**", async (route) => {
    if (route.request().resourceType() === "script") await scripts.promise;
    await route.continue();
  });

  const root = page.locator("html");
  const title = page.locator(".hero-words");
  try {
    const response = await page.goto("/", { waitUntil: "commit" });
    expect(response?.status()).toBe(200);
    await expect(root).toHaveAttribute("data-hero-intro", "loading");
    await expect(title).toHaveCSS("position", "fixed");
    await expect(page.locator(".hero-cta")).toBeHidden();
    await expect(page.locator(".hero-dome")).toBeHidden();
    const isCentered = await title.evaluate((element) => {
      const box = element.getBoundingClientRect();
      return (
        Math.abs(box.left + box.width / 2 - innerWidth / 2) < 2 &&
        Math.abs(box.top + box.height / 2 - innerHeight / 2) < 2
      );
    });
    expect(isCentered).toBe(true);
  } finally {
    scripts.resolve();
  }

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /stay secure with Kupass/,
  );
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem("kp-intro")), {
      timeout: 10_000,
    })
    .toBe("1");
  await expect(root).not.toHaveAttribute("data-hero-intro", /.+/);
  await expect(root).toHaveAttribute(
    "data-test-intro-stages",
    "loading,opening,fallback",
  );
  await expect(root).toHaveAttribute("data-test-phone-reveal", /^0\.\d+,0$/);
  await expect(
    page.getByRole("link", { name: "Download Kupass" }),
  ).toBeVisible();
  await expect(page.locator("[data-hero-shot]")).toHaveJSProperty(
    "naturalWidth",
    640,
  );

  await page.reload();
  await expect(root).not.toHaveAttribute("data-hero-intro", /.+/);
  await expect(root).not.toHaveAttribute("data-test-intro-stages", /.+/);
  expect(pageErrors).toEqual([]);
});

test("keeps the screenshot when the 3D phone misses the intro deadline", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The 3D phone requires a fine pointer.");
  const screen = Promise.withResolvers<void>();
  await page.route("**/kupass-screen.webp", async (route) => {
    await screen.promise;
    await route.continue();
  });

  const root = page.locator("html");
  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(root).toHaveAttribute("data-hero-intro", "fallback");
  } finally {
    screen.resolve();
  }

  await expect(root).not.toHaveAttribute("data-hero-intro", /.+/);
  const shot = page.locator("[data-hero-shot]");
  await expect(shot).toHaveJSProperty("naturalWidth", 640);
  await expect(shot).toBeVisible();
  await expect(page.locator(".phone-stage canvas")).toHaveCount(0);
});

test("keeps the one-screen hero and its labels opaque while scrolling", async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize(
    isMobile ? { width: 360, height: 600 } : { width: 1024, height: 550 },
  );
  await page.addInitScript(() => sessionStorage.setItem("kp-intro", "1"));
  await page.goto("/");

  const hero = page.locator(".hero");
  const version = hero.locator(".hero-meta [data-hero-scramble]");
  if (isMobile) {
    await expect(version).toBeHidden();
    await expect(hero.locator(".hero-license")).toBeHidden();
    await expect(hero.locator(".hero-tagline")).toBeHidden();
    await expect(
      hero.getByRole("link", { name: "Download Kupass" }),
    ).toBeVisible();
  } else {
    await expect(version).toHaveText("v3.1.1");
    await expect(version).toBeVisible();
    await expect(hero.getByRole("link", { name: "GPL-3.0" })).toHaveAttribute(
      "href",
      "https://github.com/nielcode-oss/kupass/blob/master/LICENSE",
    );
  }
  expect(await hero.evaluate((el) => el.clientHeight)).toBe(
    await page.evaluate(() => innerHeight),
  );

  await page.evaluate(() => window.scrollTo(0, innerHeight / 2));
  const controls = hero.locator(".hero-foot");
  await expect
    .poll(() =>
      controls.evaluate(
        (el) => new DOMMatrix(getComputedStyle(el).transform).m42,
      ),
    )
    .toBeLessThan(-10);
  await expect(controls).toHaveCSS("opacity", "1");
  await expect(hero.locator(".hero-words")).toHaveCSS("opacity", "1");
  const [stayShift, secureShift] = await hero
    .locator(".hero-word")
    .evaluateAll((words) =>
      words.map((word) => new DOMMatrix(getComputedStyle(word).transform).m41),
    );
  if (isMobile) {
    expect([stayShift, secureShift]).toEqual([0, 0]);
  } else {
    expect(stayShift).toBeGreaterThan(18);
    expect(secureShift).toBeLessThan(-20);
  }
});

test("opens and closes the mobile menu and follows section links", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "The expanding menu is part of the mobile layout.");
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-hero-intro",
    /.+/,
  );
  const toggle = page.locator(".mobile-menu__toggle");
  const menu = page.locator("#mobile-nav");
  await expect(toggle).toHaveAccessibleName("Menu");
  await expect(menu).toHaveAttribute("inert", "");

  await toggle.click();
  await expect(toggle).toHaveAccessibleName("Close");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(menu.getByRole("link", { name: "Get the app" })).toHaveAttribute(
    "href",
    "#download",
  );

  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await menu.getByRole("link", { name: "Privacy" }).click();
  await expect(page).toHaveURL(/#privacy$/);
  await expect(page.locator("#privacy")).toBeFocused();
  await expect(menu).toHaveAttribute("inert", "");
});

test("keeps the download, theme and FAQ usable with reduced motion", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-hero-intro",
    /.+/,
  );
  await expect(page.locator("[data-hero-shot]")).toBeVisible();
  const tagline = page.locator(".hero-tagline");
  if (isMobile) await expect(tagline).toBeHidden();
  else await expect(tagline).toBeVisible();
  const brand = page.locator(".site-header .brand");
  await expect(brand).toHaveCSS("font-weight", "600");
  await expect(brand.locator(".mark rect")).toHaveCount(0);
  const apkUrl =
    "https://github.com/nielcode-oss/kupass/releases/download/v3.1.1/kupass-v3.1.1.apk";
  await expect(
    page.getByRole("link", { name: "Download Kupass" }),
  ).toHaveAttribute("href", apkUrl);
  await expect(
    page.getByRole("link", { name: "Download APK" }),
  ).toHaveAttribute("href", apkUrl);
  await expect(
    page.getByRole("link", { name: "SHA-256 file" }),
  ).toHaveAttribute("href", `${apkUrl}.sha256`);
  await expect(
    page.getByRole("link", { name: "Release notes" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/nielcode-oss/kupass/releases/tag/v3.1.1",
  );
  await expect(
    page.getByText("sha256sum -c kupass-v3.1.1.apk.sha256"),
  ).toBeVisible();

  const theme = page.getByRole("button", { name: "Preview the dark theme" });
  await theme.click();
  await expect(theme).toHaveAttribute("aria-pressed", "true");

  await page.getByText("How do I install Kupass?", { exact: true }).click();
  await expect(
    page.getByText(/Download the APK on your Android phone/),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("serves canonical metadata, the share image and the branded 404", async ({
  isMobile,
  page,
  request,
}) => {
  const home = await page.goto("/");
  expect(home?.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home?.headers()["x-powered-by"]).toBeUndefined();
  await expect(page).toHaveTitle(/Kupass: the offline password manager/);
  const navbarButtonColor = await page
    .locator(".header-cta a")
    .evaluate((el) => getComputedStyle(el).backgroundColor);

  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href");
  expect(canonical).toBeTruthy();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain(
    `<loc>${canonical?.replace(/\/$/, "")}</loc>`,
  );
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain(
    `Sitemap: ${new URL("/sitemap.xml", canonical ?? undefined)}`,
  );

  const ogImage = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect(ogImage).toBeTruthy();
  expect(new URL(ogImage ?? "").pathname).toBe("/opengraph-image");
  const image = await request.get("/opengraph-image");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toContain("image/png");

  const missing = await page.goto("/missing-kupass-page");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page isn't in the vault",
  );
  await expect(page.locator(".brand")).toHaveCount(0);
  const back = page.getByRole("link", { name: "Back to Kupass" });
  await expect(back).toHaveAttribute("href", "/");
  await expect(back).toHaveCSS("background-color", navbarButtonColor);
  await expect(back).toHaveCSS("box-shadow", "none");
  if (!isMobile) {
    await back.hover();
    const fill = back.locator(".btn__fill");
    await expect(fill).toHaveCSS("clip-path", /^circle\(150% at /);
    await page.mouse.move(0, 0);
    await expect(fill).toHaveCSS("clip-path", /^circle\(0% at /);
  }
});
