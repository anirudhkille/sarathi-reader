import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow } from "./helpers";

test.describe("home and library", () => {
  test("shows the Gita hero, verse of the day and all 18 chapters", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Bhagavad Gita", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /Read chapter 1/i })).toHaveAttribute(
      "href",
      "/bhagavad-gita/1",
    );
    await expect(page.getByRole("heading", { name: "Today’s verse" })).toBeVisible();
    await expect(page.locator("a[data-chapter-card]")).toHaveCount(18);
    await expect(page.locator("a[data-chapter-card]", { hasText: "Sankhya Yoga" })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test("opens chapter and verse pages from the grid", async ({ page }) => {
    await page.goto("/");
    await page.locator('a[data-chapter-card][data-chapter="2"]').click();

    await expect(page).toHaveURL(/\/bhagavad-gita\/2$/);
    await expect(page.getByRole("heading", { name: "Sankhya Yoga", level: 1 })).toBeVisible();
    await expect(page.getByText("72 verses", { exact: true })).toBeVisible();

    const summary = page.getByRole("button", { name: "Chapter summary" });
    await summary.click();
    await expect(summary).toHaveAttribute("aria-expanded", "true");

    await page.locator('a[href="/bhagavad-gita/2/47"]').click();
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/47$/);
    await expect(page.locator("#verse-reference")).toHaveText("Verse 2.47");
  });
});
