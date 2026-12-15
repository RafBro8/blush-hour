import { expect, test, type Page } from "@playwright/test";
import { pinToday, seedLookBoard, seedTryOn } from "./support";

// Inputs are visually hidden inside their labels, so tests click the label, as a visitor does.
const service = (page: Page, name: string) => page.locator("label").filter({ hasText: name }).first();
const day = (page: Page, key: string) => page.locator(`label:has(input[name=day][value="${key}"])`);
const firstFreeTime = (page: Page) => page.locator("label:has(input[name=time]:not([disabled]))").first();

test.beforeEach(async ({ page }) => pinToday(page));

test("closed days cannot be picked", async ({ page }) => {
  await page.goto("/book");
  await service(page, "Express glow").click();
  await expect(page.locator('input[name=day][value="2027-03-07"]')).toBeDisabled();
  await expect(page.locator('input[name=day][value="2027-03-08"]')).toBeDisabled();
  await expect(page.locator('input[name=day][value="2027-03-02"]')).toBeEnabled();
});

test("Saturday studio visits start at noon, after the weddings", async ({ page }) => {
  await page.goto("/book");
  await service(page, "Express glow").click();
  await day(page, "2027-03-13").click();
  await expect(page.getByText("Saturday mornings are kept for weddings")).toBeVisible();
  await expect(page.locator("input[name=time]").first()).toHaveAttribute("value", "720");
});

test("the whole booking, with checks, carrying saved looks and try-on colours", async ({ page }) => {
  await seedLookBoard(page, ["smoke-berry"]);
  await seedTryOn(page, { lip: "Plum", blush: "Peach" });
  await page.goto("/book");
  const confirm = page.getByRole("button", { name: "Confirm my booking" });
  await expect(confirm).toBeDisabled();

  await service(page, "Express glow").click();
  await day(page, "2027-03-02").click();
  await firstFreeTime(page).click();
  await expect(page.getByText(/Tuesday, March 2 at \d{1,2}:\d{2} [ap]m, from \$60/).first()).toBeVisible();
  await expect(page.getByText("Your Look board comes too (1)")).toBeVisible();

  await confirm.click();
  await expect(page.getByText("Please add your name.")).toBeVisible();
  await page.getByLabel("Your name").fill("Anna Nowak");
  await confirm.click();
  await expect(page.getByText("Please add a phone number or an email address, so we can confirm.")).toBeVisible();
  await page.getByLabel("Phone").fill("(708) 555-0100");
  await confirm.click();

  const done = page.locator("[aria-live=polite]").filter({ hasText: "Booked in" });
  await expect(done.getByRole("heading", { name: "See you soon, Anna!" })).toBeVisible();
  await expect(done).toContainText(/Express glow, Tuesday, March 2 at \d{1,2}:\d{2} [ap]m, from \$60\./);
  await expect(done).toContainText("Your 1 saved look goes to your artist.");
  await expect(done).toContainText("Your try-on colours (Plum lips and Peach blush) go too.");
  await expect(done).toContainText("Demo site: nothing was booked, sent or saved.");

  await done.getByRole("button", { name: "Book something else" }).click();
  await expect(confirm).toBeDisabled();
});

test("the Polish booking: 24-hour times, Polish dates and no name in the greeting", async ({ page }) => {
  await seedTryOn(page, { lip: "Plum", blush: "Peach" });
  await page.goto("/pl/rezerwacja");
  await service(page, "Szybki blask").click();
  await day(page, "2027-03-02").click();
  await expect(page.getByText(/^wtorek, 2 marca, 30 min\./)).toBeVisible();
  await expect(firstFreeTime(page)).toHaveText(/^\d{1,2}:\d{2}$/);
  await firstFreeTime(page).click();

  const confirm = page.getByRole("button", { name: "Potwierdź rezerwację" });
  await confirm.click();
  await expect(page.getByText("Podaj swoje imię.")).toBeVisible();
  await page.getByLabel("Imię").fill("Anna");
  await page.getByLabel("E-mail").fill("not-an-email");
  await confirm.click();
  await expect(page.getByLabel("E-mail")).toHaveAccessibleDescription("Sprawdź adres e-mail, na przykład imie@example.com.");
  await expect(page.getByText("Do zobaczenia!")).toHaveCount(0);
  await page.getByLabel("E-mail").fill("anna@example.com");
  await confirm.click();

  const done = page.locator("[aria-live=polite]").filter({ hasText: "Zarezerwowane" });
  await expect(done.getByRole("heading", { name: "Do zobaczenia!" })).toBeVisible();
  await expect(done).toContainText(/Szybki blask, wtorek, 2 marca, godz\. \d{1,2}:\d{2}, od 60\s\$\./);
  await expect(done).toContainText("Kolory z przymierzalni też: szminka Śliwka i róż Brzoskwinia.");
});

test("closed days on a phone show a cross, still announced as closed", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/pl/rezerwacja");
  const sunday = day(page, "2027-03-07");
  await expect(sunday.locator("[aria-hidden=true]")).toHaveText("×");
  await expect(sunday.getByText("Nieczynne")).toHaveClass(/sr-only/);
});

test("choices made in English are still there in Polish", async ({ page }) => {
  await page.goto("/book");
  await service(page, "Express glow").click();
  await day(page, "2027-03-02").click();
  await firstFreeTime(page).click();
  const time = await page.locator("input[name=time]:checked").getAttribute("value");
  await expect(page).toHaveURL(`/book?service=studio-express-glow&day=2027-03-02&time=${time}`);

  await page.getByRole("link", { name: "Polski" }).click();
  await expect(page).toHaveURL(`/pl/rezerwacja?service=studio-express-glow&day=2027-03-02&time=${time}`);
  await expect(page.locator('input[name=service][value="studio-express-glow"]')).toBeChecked();
  await expect(page.locator('input[name=day][value="2027-03-02"]')).toBeChecked();
  await expect(page.locator(`input[name=time][value="${time}"]`)).toBeChecked();
  await expect(page.getByRole("button", { name: "Potwierdź rezerwację" })).toBeEnabled();
});

test("a booking link that no longer fits opens on a clean form", async ({ page }) => {
  // 7 March is a Sunday: closed, so the day and time are ignored and the service kept.
  await page.goto("/book?service=studio-express-glow&day=2027-03-07&time=720");
  await expect(page.locator('input[name=service][value="studio-express-glow"]')).toBeChecked();
  await expect(page.locator("input[name=day]:checked")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Confirm my booking" })).toBeDisabled();
});
