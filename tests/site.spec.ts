import { expect, test } from "@playwright/test";

test("runs the Kupass intro once and loads the phone preview", async ({
  page,
}) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /stay secure with Kupass/,
  );
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem("kp-intro")), {
      timeout: 10_000,
    })
    .toBe("1");
  await expect(page.locator("#loader")).toBeHidden();
  await expect(page.locator("[data-hero-shot]")).toHaveJSProperty(
    "naturalWidth",
    640,
  );

  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bseen\b/);
  await expect(page.locator("#loader")).toBeHidden();
  expect(pageErrors).toEqual([]);
});

test("keeps the download, theme and FAQ usable with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/\brm\b/);
  await expect(page.locator("#loader")).toBeHidden();
  await expect(page.locator("[data-hero-shot]")).toBeVisible();
  await expect(
    page.getByText("your vault never leaves your phone", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".brand .mark")).toHaveAttribute(
    "viewBox",
    "0 0 104 104",
  );
  await expect(
    page.getByRole("link", { name: "Download APK" }),
  ).toHaveAttribute(
    "href",
    /^https:\/\/github\.com\/kudanilll\/kupass\/releases\/download\/.+\.apk$/,
  );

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
  page,
  request,
}) => {
  const home = await page.goto("/");
  expect(home?.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home?.headers()["x-powered-by"]).toBeUndefined();
  await expect(page).toHaveTitle(/Kupass: the offline password manager/);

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
    "This page isn't in the vault.",
  );
});
