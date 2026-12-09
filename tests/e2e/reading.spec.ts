import { expect, test } from "@playwright/test";
import { expectVerse } from "./helpers";

test.describe("verse reading experience", () => {
  test("renders Sanskrit, translation, word meanings and keyboard navigation", async ({ page }) => {
    await page.goto("/bhagavad-gita/2/47");
    await expectVerse(page, "Verse 2.47");

    await expect(page.locator('[lang="sa"]').first()).toContainText("कर्मण्येवाधिकारस्ते");
    await expect(page.getByText(/right to work/i)).toBeVisible();
    await expect(page.getByText("Translated by Shri Purohit Swami")).toBeVisible();

    await page.getByRole("button", { name: /Word meanings/ }).click();
    await expect(page.getByText(/in prescribed duties/)).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/48$/);
    await expect(page.locator("#verse-reference")).toHaveText("Verse 2.48");
    await page.keyboard.press("ArrowLeft");
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/47$/);
  });

  test("bookmarks and marks a verse read across reloads", async ({ page }) => {
    await page.goto("/bhagavad-gita/2/47");
    await page.getByRole("button", { name: "Bookmark", exact: true }).click();
    await expect(page.getByRole("button", { name: "Saved", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Mark read", exact: true }).click();
    await expect(page.getByRole("button", { name: "Read", exact: true })).toBeVisible();

    await page.reload();
    await expect(page.getByRole("button", { name: "Saved", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Read", exact: true })).toBeVisible();
  });

  test("copies the complete verse to the clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/bhagavad-gita/2/47");
    await page.getByRole("button", { name: "Copy", exact: true }).click();
    await expect(page.getByText("Verse copied")).toBeVisible();

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain("कर्मण्येवाधिकारस्ते");
    expect(clipboard).toContain("right to work");
    expect(clipboard).toContain("Verse 2.47");
  });
});
