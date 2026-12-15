import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ALL_PAGES, expectNoSidewaysScroll, PAGES, SITE, watchErrors } from "./support";

for (const { path, lang, h1 } of ALL_PAGES) {
  test(`${path} loads cleanly`, async ({ page }) => {
    const errors = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toHaveText(h1);
    await expect(page.getByText(lang === "pl" ? "Strona demo" : "Demo site", { exact: true }).first()).toBeVisible();
    await expect(page.locator('a[href="https://goodlookingdigital.com"]').first()).toBeVisible();
    await expectNoSidewaysScroll(page);
    expect(errors).toEqual([]);
  });

  test(`${path} has no serious accessibility problems`, async ({ page }, info) => {
    test.skip(info.project.name !== "chromium", "One engine is enough for the scan");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // axe's types are built against a slightly older Playwright Page; the
    // object is the same at runtime, so the cast only bridges the type versions.
    const options = { page } as unknown as ConstructorParameters<typeof AxeBuilder>[0];
    const results = await new AxeBuilder(options).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(
      serious.map(
        (v) =>
          `${v.id}: ${v.nodes
            .map((n) => n.target.join(" "))
            .slice(0, 3)
            .join(" | ")}`,
      ),
    ).toEqual([]);
  });
}

for (const pair of PAGES) {
  test(`${pair.en} and ${pair.pl} point search engines at each other`, async ({ page }) => {
    const full = (p: string) => (p === "/" ? SITE : `${SITE}${p}`);
    for (const path of [pair.en, pair.pl]) {
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", full(path));
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", full(pair.en));
      await expect(page.locator('link[rel="alternate"][hreflang="pl"]')).toHaveAttribute("href", full(pair.pl));
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", full(pair.en));
    }
  });
}

test("unknown pages show the branded not-found page, with a way into Polish", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This page has slipped out of frame.");
  await page.getByRole("link", { name: "Strona główna po polsku" }).click();
  await expect(page).toHaveURL("/pl");
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
});

test("unknown Polish addresses are not found either", async ({ page }) => {
  const res = await page.goto("/pl/nie-ma-takiej-strony");
  expect(res?.status()).toBe(404);
});

test("the demo is kept out of search engines in both languages", async ({ page }) => {
  for (const path of ["/", "/pl"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test("pages refuse framing and only talk to their own server", async ({ request }) => {
  const res = await request.get("/try-on");
  const csp = res.headers()["content-security-policy"];
  expect(csp).toContain("frame-ancestors 'none'");
  // The try-on engine tries to send usage data to Google; this keeps it on the device.
  expect(csp).toMatch(/connect-src 'self'(;|$)/);
});

test("links shared in a text or on social media get a preview image, in both languages", async ({ page, request }) => {
  for (const path of ["/", "/pl/sluby"]) {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    // Absolute and on the live address: a social site cannot fetch a localhost image.
    expect(og, `${path} has a preview image`).toMatch(/^https:\/\/blush-hour\.vercel\.app\//);
    const img = await request.get(new URL(og!).pathname);
    expect(img.status()).toBe(200);
    expect(img.headers()["content-type"]).toContain("image/");
  }
});

test("saved to an iPhone home screen, the site has its own icon", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
  expect(href).toBeTruthy();
  const icon = await request.get(href!);
  expect(icon.status()).toBe(200);
  expect(icon.headers()["content-type"]).toBe("image/png");
});

test("sample figures are labelled as samples, in both languages", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toContainText("from 212 sample reviews");
  await expect(page.locator("main")).toContainText("Demo number: calls and texts do not reach anyone.");
  await expect(page.locator("footer")).toContainText("(708) 555-0142 is a demo number");
  await expect(page.locator("footer").getByRole("link", { name: "Talk to Good Looking Digital" })).toHaveAttribute(
    "href",
    "https://goodlookingdigital.com/contact",
  );

  await page.goto("/pl");
  await expect(page.locator("main")).toContainText("z 212 przykładowych opinii");
  await expect(page.locator("main")).toContainText("Numer demo: połączenia i SMS-y do nikogo nie trafią.");
  await expect(page.locator("footer").getByRole("link", { name: "Porozmawiaj z Good Looking Digital" })).toHaveAttribute(
    "href",
    "https://goodlookingdigital.com/pl/kontakt",
  );
});

test("the home page's sample morning has the same headcount as the planner's", async ({ page }) => {
  await page.goto("/bridal#planner");
  const groups = ["Bridesmaids", "Mums and family", "Flower girls"];
  let people = 1; // the bride
  for (const g of groups) {
    const label = await page.getByRole("status", { name: new RegExp(`^${g}: \\d+$`) }).getAttribute("aria-label");
    people += Number(label!.split(": ")[1]);
  }
  await page.goto("/");
  await expect(page.locator("main")).toContainText(`${people} people · planned to the minute`);
});
