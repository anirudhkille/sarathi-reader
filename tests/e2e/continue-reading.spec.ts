import { expect, test } from "@playwright/test";

test.describe("reading position", () => {
  test("offers to continue at the last read verse", async ({ page }) => {
    await page.goto("/bhagavad-gita/3/21");
    await expect(page.locator("#verse-reference")).toHaveText("Verse 3.21");
    await page.waitForFunction(() => {
      const raw = localStorage.getItem("sarathi:progress:v1");
      if (!raw) return false;
      try {
        return JSON.parse(raw).lastRead?.reference === "Verse 3.21";
      } catch {
        return false;
      }
    });

    await page.goto("/");
    const continueLink = page.getByRole("link", { name: /Continue.*Verse 3\.21/ });
    await expect(continueLink).toBeVisible();
    await continueLink.click();
    await expect(page).toHaveURL(/\/bhagavad-gita\/3\/21$/);
  });
});
