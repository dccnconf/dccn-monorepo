import { expect, test } from "@playwright/test";

test.describe("Support page", () => {
  test("opens in English", async ({ page }) => {
    const response = await page.goto("/2026/support");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Support | DCCN'2026");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact Us");
  });

  test("opens in Russian", async ({ page }) => {
    const response = await page.goto("/ru/2026/support");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Поддержка | DCCN'2026");
  });
});
