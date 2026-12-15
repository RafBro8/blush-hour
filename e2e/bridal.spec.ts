import { expect, test, type Page } from "@playwright/test";
import { seedLookBoard, seedTryOn } from "./support";

const planner = (page: Page) => page.locator("#planner");
const total = (page: Page) =>
  planner(page)
    .getByRole("region", { name: "Estimate" })
    .getByText(/^from \$[\d,]+$/);
const dollars = async (page: Page) => Number((await total(page).innerText()).replace(/\D/g, ""));

test("the planner rebuilds the morning and the estimate on every change", async ({ page }) => {
  await page.goto("/bridal#planner");
  const morning = planner(page).getByRole("region", { name: "Your morning" });
  await expect(morning.getByRole("heading", { name: "Ready by 2:00 pm" })).toBeVisible();
  const before = await dollars(page);

  await planner(page).getByRole("button", { name: "15 minutes later" }).click();
  await expect(morning.getByRole("heading", { name: "Ready by 2:15 pm" })).toBeVisible();

  await planner(page).getByRole("button", { name: "One fewer: bridesmaids" }).click();
  await expect(planner(page).getByRole("status", { name: "Bridesmaids: 3" })).toBeVisible();
  await expect.poll(() => dollars(page)).toBeLessThan(before);

  // The bride is always last in the chair, finishing before touch-ups.
  const chairs = morning.getByRole("list", { name: "Chair by chair" });
  await expect(chairs).toContainText("Touch-ups, dress and photos");
  await expect(chairs.getByRole("listitem").last()).toContainText("Everyone ready. Go and get married!");
});

test("a shared plan opens exactly as it was made", async ({ page, context }) => {
  // Capture the share instead of opening the phone's share sheet.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data: ShareData) => {
        (window as unknown as { shared: ShareData }).shared = data;
      },
    });
  });
  await page.goto("/bridal#planner");
  await planner(page).getByRole("button", { name: "15 minutes earlier" }).click();
  await planner(page).getByRole("button", { name: "One more: mums and family" }).click();
  await planner(page).getByRole("button", { name: "Share with my bridesmaids" }).click();
  const shared = await page.waitForFunction(() => (window as unknown as { shared?: ShareData }).shared);
  const { url, text } = (await shared.jsonValue()) as ShareData;
  expect(text).toContain("ready by 1:45 pm");
  // Only times and counts travel in the link, never a name or a contact.
  expect(url).toMatch(/\/bridal\?r=825&/);

  const friend = await context.newPage();
  await friend.goto(url!);
  await expect(
    planner(friend).getByRole("region", { name: "Your morning" }).getByRole("heading", { name: "Ready by 1:45 pm" }),
  ).toBeVisible();
  await expect(planner(friend).getByRole("status", { name: "Mums and family: 3" })).toBeVisible();
});

test("Check my date sends the whole plan, with checks", async ({ page }) => {
  await seedLookBoard(page, ["lashes-last", "rose-gold"]);
  await seedTryOn(page, { lip: "Mauve", blush: "Rose" });
  await page.goto("/bridal#planner");
  await planner(page).getByRole("button", { name: "Check my date" }).click();
  const box = page.locator("#check-date");
  await expect(box.getByLabel("Wedding date")).toBeFocused();

  const send = box.getByRole("button", { name: "Send my plan" });
  await send.click();
  await expect(box.getByText("Please add your wedding date.")).toBeVisible();
  await expect(box.getByText("Please add your name.")).toBeVisible();
  await expect(box.getByLabel("Wedding date")).toBeFocused();
  await expect(box.getByLabel("Wedding date")).toHaveAttribute("aria-invalid", "true");
  await box.getByLabel("Wedding date").fill("2027-06-12");
  await box.getByLabel("Your name").fill("Anna Nowak");
  await send.click();
  await expect(box).toContainText("Please add a phone number or an email address, so we can reply.");
  // Something typed that no one could reply to is not a contact.
  await box.getByLabel("Email").fill("not-an-email");
  await send.click();
  await expect(box.getByLabel("Email")).toHaveAccessibleDescription("Please check the email address, for example name@example.com.");
  await expect(box.getByLabel("Email")).toBeFocused();
  await box.getByLabel("Email").fill("");
  await box.getByLabel("Phone").fill("(708) 555-0100");
  await send.click();

  await expect(box.getByRole("heading", { name: "Thank you, Anna!" })).toBeVisible();
  await expect(box).toContainText("Your morning for Saturday, June 12, 2027 is with Blush Hour: ready by 2:00 pm");
  await expect(box).toContainText("Your 2 saved looks are with it too.");
  await expect(box).toContainText("Your try-on colours (Mauve lips and Rose blush) too.");
  await expect(box).toContainText("Demo site: nothing was sent and nothing was saved.");
});

test("the Polish planner speaks Polish, with a 24-hour clock", async ({ page }) => {
  await seedLookBoard(page, ["lashes-last", "rose-gold"]);
  await page.goto("/pl/sluby#planner");
  await expect(
    planner(page).getByRole("region", { name: "Twój poranek" }).getByRole("heading", { name: "Wszystko gotowe na 14:00" }),
  ).toBeVisible();
  await expect(planner(page).getByRole("region", { name: "Wycena" })).toContainText(/od [\d\s]+\$/);

  await planner(page).getByRole("button", { name: "Sprawdź termin" }).click();
  const box = page.locator("#check-date");
  await box.getByLabel("Data ślubu").fill("2027-06-12");
  await box.getByLabel("Imię").fill("Anna");
  await box.getByLabel("E-mail").fill("anna@example.com");
  await box.getByRole("button", { name: "Wyślij plan" }).click();
  // No name in the greeting: Polish would need it in the vocative.
  await expect(box.getByRole("heading", { name: "Dziękujemy!" })).toBeVisible();
  await expect(box).toContainText("Twój poranek na 12 czerwca 2027 (sobota) jest już u nas: wszystko gotowe na 14:00");
  await expect(box).toContainText("Dołączyliśmy też 2 zapisane makijaże.");
});

test("a plan in progress carries across to the other language", async ({ page }) => {
  await page.goto("/bridal#planner");
  await planner(page).getByRole("button", { name: "15 minutes later" }).click();
  await planner(page).getByRole("button", { name: "One fewer: bridesmaids" }).click();
  await page.getByRole("link", { name: "Polski" }).click();
  await expect(page).toHaveURL(/\/pl\/sluby\?r=855&.*#planner$/);
  await expect(
    planner(page).getByRole("region", { name: "Twój poranek" }).getByRole("heading", { name: "Wszystko gotowe na 14:15" }),
  ).toBeVisible();
  await expect(planner(page).getByRole("status", { name: "Druhny: 3" })).toBeVisible();
});

test("the Polish wedding enquiry checks the phone number in Polish", async ({ page }) => {
  await page.goto("/pl/sluby#planner");
  await planner(page).getByRole("button", { name: "Sprawdź termin" }).click();
  const box = page.locator("#check-date");
  await box.getByLabel("Data ślubu").fill("2027-06-12");
  await box.getByLabel("Imię").fill("Anna");
  await box.getByLabel("Telefon").fill("555-01");
  await box.getByRole("button", { name: "Wyślij plan" }).click();
  await expect(box.getByLabel("Telefon")).toHaveAccessibleDescription("Sprawdź numer telefonu: 10 cyfr, na przykład (708) 555-0100.");
  await expect(box.getByRole("heading", { name: "Dziękujemy!" })).toHaveCount(0);
});
