import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
  test("opens in English", async ({ page }) => {
    const response = await page.goto("/2026");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("DCCN'2026");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Distributed Computer and Communication Networks",
    );
  });

  test("opens in Russian", async ({ page }) => {
    const response = await page.goto("/ru/2026");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("DCCN'2026");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Распределённые компьютерные",
    );
  });
});
