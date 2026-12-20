import { expect, test } from "@playwright/test";

test.describe("Authors page", () => {
  test("opens in English", async ({ page }) => {
    const response = await page.goto("/2026/authors");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Authors | DCCN'2026");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Instructions for Authors");
  });

  test("opens in Russian", async ({ page }) => {
    const response = await page.goto("/ru/2026/authors");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Авторам | DCCN'2026");
  });
});
