import { expect, test } from "@playwright/test";

test("the try-on engine downloads only when someone starts it", async ({ page }) => {
  const engine: string[] = [];
  page.on("request", (r) => {
    if (/\/tryon\//.test(r.url())) engine.push(r.url());
  });
  await page.goto("/try-on");
  await page.waitForLoadState("networkidle");
  expect(engine).toEqual([]);
});

test("a model photo takes the chosen colours to the booking", async ({ page }, info) => {
  // The face engine is the same code in every browser; one is enough, and it is slow to start.
  test.skip(info.project.name !== "chromium", "Face engine checked in Chrome only");
  test.setTimeout(120_000);
  const crashes: string[] = [];
  page.on("pageerror", (e) => crashes.push(e.message));
  const outside: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith("http://127.0.0.1") && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) outside.push(r.url());
  });

  await page.goto("/try-on");
  await page.getByRole("button", { name: "Model 1", exact: true }).click();
  await expect(page.getByRole("img", { name: "Your face with the chosen lip colour and blush" })).toBeVisible({ timeout: 90_000 });
  await expect(page.getByText("We could not find a face in this photo.")).toHaveCount(0);

  await page.getByRole("group", { name: "Lip colour" }).locator("label").filter({ hasText: "Plum" }).click();
  await page.getByRole("group", { name: "Blush" }).locator("label").filter({ hasText: "Peach" }).click();
  await page.getByRole("link", { name: "Book with this look" }).click();
  await expect(page).toHaveURL("/book");
  await expect(page.getByText("From the try-on:")).toBeVisible();
  await expect(page.getByText(/Plum/).first()).toBeVisible();

  expect(crashes).toEqual([]);
  // Nothing leaves the device: the photo, the engine and the colours all stay local.
  expect(outside).toEqual([]);
});

test("the Polish try-on names its shades in Polish", async ({ page }) => {
  await page.goto("/pl/przymierz");
  await expect(page.getByText("Na czym przymierzyć")).toBeVisible();
  for (const name of ["Moja kamera", "Modelka 1", "Moje zdjęcie"]) {
    await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
  }
  const lips = page.getByRole("group", { name: "Szminka" });
  await expect(lips).toContainText("Śliwka");
  await expect(lips).toContainText("Klasyczna czerwień");
});
