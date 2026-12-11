import { expect, test } from "@playwright/test";
import { openSettings } from "./helpers";

test.describe("reading settings", () => {
  test("returns focus to the settings trigger after closing", async ({ page }) => {
    await page.goto("/");
    await openSettings(page);

    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Reading settings" })).toBeFocused();
  });

  test("persists theme, language, content visibility and font size", async ({ page }) => {
    await page.goto("/bhagavad-gita/2/47");
    await openSettings(page);

    await page.getByRole("button", { name: "Sepia", exact: true }).click();
    await expect(page.locator("html")).toHaveClass(/sepia/);

    await page.getByRole("button", { name: "हिन्दी", exact: true }).click();
    const slider = page.getByRole("slider", { name: "Reading font size" });
    await slider.focus();
    await slider.press("End");
    await expect
      .poll(() =>
        page.evaluate(() =>
          getComputedStyle(document.documentElement).getPropertyValue("--reading-size").trim(),
        ),
      )
      .toBe("24px");

    await page.getByRole("switch", { name: "Show Sanskrit" }).click();
    await page.keyboard.press("Escape");

    await expect(page.getByText("Translated by Swami Ramsukhdas")).toBeVisible();
    await expect(page.locator('article [lang="sa"]')).toHaveCount(0);

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/sepia/);
    await expect(page.getByText("Translated by Swami Ramsukhdas")).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() =>
          getComputedStyle(document.documentElement).getPropertyValue("--reading-size").trim(),
        ),
      )
      .toBe("24px");
    await expect(page.locator('article [lang="sa"]')).toHaveCount(0);
  });
});
