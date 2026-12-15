import { expect, test } from "@playwright/test";
import { isPhone } from "./support";

const MENU = [
  { en: "Services", pl: "Usługi", to: { en: "/services", pl: "/pl/uslugi" } },
  { en: "Wedding mornings", pl: "Śluby", to: { en: "/bridal", pl: "/pl/sluby" } },
  { en: "Gallery", pl: "Galeria", to: { en: "/gallery", pl: "/pl/galeria" } },
  { en: "Try on", pl: "Przymierz", to: { en: "/try-on", pl: "/pl/przymierz" } },
  { en: "About", pl: "O nas", to: { en: "/about", pl: "/pl/o-nas" } },
] as const;

const menuWords = {
  en: { home: "/", main: "Main", open: "Open menu", dialog: "Menu" },
  pl: { home: "/pl", main: "Menu główne", open: "Otwórz menu", dialog: "Menu" },
} as const;

for (const lang of ["en", "pl"] as const) {
  const w = menuWords[lang];
  for (const item of MENU) {
    test(`menu "${item[lang]}" opens ${item.to[lang]} at the top of the page`, async ({ page }) => {
      await page.goto(w.home);
      await page.mouse.wheel(0, 900);
      if (isPhone(page)) {
        await page.getByRole("button", { name: w.open }).click();
        await page.getByRole("dialog", { name: w.dialog }).getByRole("link", { name: item[lang], exact: true }).click();
      } else {
        await page.getByRole("navigation", { name: w.main }).getByRole("link", { name: item[lang], exact: true }).click();
      }
      // Generous: on a busy machine the first client-side navigation can be slow.
      await expect(page).toHaveURL(item.to[lang], { timeout: 15_000 });
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toBeInViewport();
    });
  }
}

test("the contact link in the menu lands on the map and hours", async ({ page }) => {
  await page.goto("/");
  if (isPhone(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Visit", exact: true }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Visit", exact: true }).click();
  }
  await expect(page).toHaveURL("/book#visit");
  await expect(page.locator("#visit")).toBeInViewport();
});

test("the phone menu locks the page behind it and closes with Escape", async ({ page }) => {
  test.skip(!isPhone(page), "Phone menu only");
  await page.goto("/pl");
  await page.getByRole("button", { name: "Otwórz menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await expect(menu).toContainText("Godziny otwarcia");
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
});

test("call, text and book stay one thumb away on a phone", async ({ page }) => {
  await page.goto("/pl/galeria");
  const bar = page.getByRole("navigation", { name: "Szybki kontakt" });
  if (!isPhone(page)) {
    await expect(bar).toBeHidden();
    return;
  }
  await page.mouse.wheel(0, 2000);
  await expect(bar).toBeInViewport();
  await expect(bar.getByRole("link", { name: "Zadzwoń" })).toHaveAttribute("href", "tel:+17085550142");
  await expect(bar.getByRole("link", { name: "SMS" })).toHaveAttribute("href", "sms:+17085550142");
  await bar.getByRole("link", { name: "Zarezerwuj" }).click();
  await expect(page).toHaveURL("/pl/rezerwacja");
});

test.describe("languages", () => {
  test("EN | PL switches to the same page in the other language and back", async ({ page }) => {
    await page.goto("/bridal");
    await page.getByRole("link", { name: "Polski" }).click();
    await expect(page).toHaveURL("/pl/sluby");
    await expect(page.locator("h1")).toHaveText(/^Poranek ślubu/);
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/bridal");
    await expect(page.locator("h1")).toHaveText(/^Your wedding morning,/);
  });

  test.describe("with a browser set to Polish", () => {
    test.use({ locale: "pl-PL" });

    test("the home page opens in Polish", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL("/pl");
      await expect(page.locator("h1")).toHaveText(/^Twój blask,/);
    });

    test("other pages stay as linked", async ({ page }) => {
      await page.goto("/gallery");
      await expect(page).toHaveURL("/gallery");
    });

    test("choosing English is remembered for the visit", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL("/pl");
      await page.getByRole("link", { name: "English" }).click();
      await expect(page).toHaveURL("/");
      await page.goto("/");
      await expect(page.locator("h1")).toHaveText(/^Your glow,/);
    });
  });
});
