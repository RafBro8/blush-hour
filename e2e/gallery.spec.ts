import { expect, test } from "@playwright/test";

test("the filters show one kind of look at a time", async ({ page }) => {
  await page.goto("/gallery");
  const filters = page.getByRole("group", { name: "Show looks" });
  const all = await page.locator("main figure").count();
  const chip = filters.getByRole("button", { name: /^Full glam/ });
  const expected = Number((await chip.locator("span").innerText()).trim());
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("main figure")).toHaveCount(expected);
  expect(expected).toBeLessThan(all);
  await filters.getByRole("button", { name: /^All looks/ }).click();
  await expect(page.locator("main figure")).toHaveCount(all);
});

test("the full-screen viewer moves with the arrow keys and closes with Escape", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "View Lashes, last thing full screen" }).click();
  const viewer = page.getByRole("dialog", { name: /^Lashes, last thing, 1 of \d+$/ });
  await expect(viewer).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog", { name: /, 2 of \d+$/ })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("hearts fill the Look board, which stays on this device and goes with a booking", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Save Smoke and berry to your Look board" }).click();
  await page.getByRole("button", { name: "Save Rose and gold to your Look board" }).click();
  await expect(page.getByRole("button", { name: "Remove Rose and gold from your Look board" })).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  const open = page.getByRole("button", { name: /My Look board/ });
  await expect(open).toContainText("2");
  await open.click();
  const board = page.getByRole("dialog", { name: "Your Look board" });
  await expect(board).toContainText("2 looks you love");
  await board.getByRole("button", { name: "Remove Smoke and berry" }).click();
  await expect(board).toContainText("1 look you love");

  await board.getByRole("link", { name: "Book with these looks" }).click();
  await expect(page).toHaveURL("/book");
  await expect(page.getByText("Your Look board comes too (1)")).toBeVisible();
});

test("the Polish Look board counts in Polish", async ({ page }) => {
  await page.goto("/pl/galeria");
  for (const title of ["Rzęsy na sam koniec", "Róż i złoto", "Niskie upięcie"]) {
    await page.getByRole("button", { name: `Zapisz na tablicy inspiracji: ${title}` }).click();
  }
  await page.getByRole("button", { name: /Moja tablica/ }).click();
  const board = page.getByRole("dialog", { name: "Twoja tablica inspiracji" });
  await expect(board).toContainText("3 ulubione makijaże");
  await expect(board.getByRole("link", { name: "Zarezerwuj z tymi makijażami" })).toHaveAttribute("href", "/pl/rezerwacja");
  await expect(board.getByRole("link", { name: "Zaplanuj poranek ślubu" })).toHaveAttribute("href", "/pl/sluby#planner");
  await board.getByRole("button", { name: "Wyczyść tablicę" }).click();
  await expect(board).toContainText("Nic tu jeszcze nie ma.");
});
