import { expect, test } from "@playwright/test";

test.describe("legacy routes and errors", () => {
  test("redirects legacy chapter and verse URLs", async ({ page }) => {
    await page.goto("/chapter/2");
    await expect(page).toHaveURL(/\/bhagavad-gita\/2$/);
    await page.goto("/chapter/2/verse/47");
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/47$/);
  });

  test("returns 404 for an unknown verse", async ({ page }) => {
    const response = await page.goto("/bhagavad-gita/2/999");
    expect(response?.status()).toBe(404);
  });
});
