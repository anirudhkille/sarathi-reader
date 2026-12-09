import { expect, test } from "@playwright/test";

test.describe("bookmarks", () => {
  test("saves a verse, annotates it and removes it", async ({ page }) => {
    await page.goto("/bhagavad-gita/2/47");
    await page.getByRole("button", { name: "Bookmark", exact: true }).click();

    await page.goto("/bookmarks");
    await expect(page.getByRole("heading", { name: "Bookmarks", level: 1 })).toBeVisible();
    await expect(page.getByText("Verse 2.47").first()).toBeVisible();

    await page.getByRole("button", { name: "Add note" }).click();
    await page.getByRole("textbox", { name: "Bookmark note" }).fill("Act without clinging.");
    await page.getByRole("button", { name: "Save note" }).click();
    await expect(page.locator("article").getByText("Act without clinging.")).toBeVisible();

    await page.reload();
    await expect(page.locator("article").getByText("Act without clinging.")).toBeVisible();
    await page.getByRole("button", { name: "Remove bookmark" }).click();
    await expect(
      page.getByRole("heading", { name: "Keep the verses that stay with you" }),
    ).toBeVisible();
  });
});
