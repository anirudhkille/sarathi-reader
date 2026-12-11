import { expect, test } from "@playwright/test";

test.describe("search", () => {
  test("loads the search index only after a query is entered", async ({ page }) => {
    const indexRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("search-index.json")) indexRequests.push(request.url());
    });

    await page.goto("/search");
    await page.waitForLoadState("networkidle");
    expect(indexRequests).toHaveLength(0);

    await page.getByRole("textbox", { name: "Search verses" }).fill("duty");
    await expect.poll(() => indexRequests.length, { timeout: 30_000 }).toBeGreaterThan(0);
  });

  test("jumps to a verse from a reference", async ({ page }) => {
    await page.goto("/search");
    await page.getByRole("textbox", { name: "Search verses" }).fill("2.47");
    await expect(page.getByText("Exact reference")).toBeVisible({ timeout: 30_000 });

    await page
      .getByRole("button", { name: /Verse 2\.47/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/47$/, { timeout: 30_000 });
  });

  test("finds translations and highlights the query", async ({ page }) => {
    await page.goto("/search");
    await page.getByRole("textbox", { name: "Search verses" }).fill("right to work");
    await expect(page.locator("mark").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Verse 2\.47/ }).first()).toBeVisible();
    await page
      .getByRole("button", { name: /Verse 2\.47/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/47$/, { timeout: 30_000 });
  });

  test("opens the command palette with the keyboard", async ({ page, isMobile }) => {
    test.skip(isMobile, "Keyboard shortcut is a desktop interaction");
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("combobox", { name: "Search verses" }).fill("2.47");
    await page
      .getByRole("option", { name: /Verse 2\.47/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/47$/, { timeout: 30_000 });
  });
});
