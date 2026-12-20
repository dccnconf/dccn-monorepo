import { expect, test } from "@playwright/test";

test.describe("Program page", () => {
  test("opens in English", async ({ page }) => {
    const response = await page.goto("/2026/program");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Schedule | DCCN'2026");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Conference Schedule");
  });

  test("opens in Russian", async ({ page }) => {
    const response = await page.goto("/ru/2026/program");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Расписание | DCCN'2026");
  });
});
