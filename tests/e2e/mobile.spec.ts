import { expect, test } from "@playwright/test";

test.describe("mobile navigation", () => {
  test("opens the library menu and reader contents", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile-only navigation");

    await page.goto("/");
    await page.getByRole("button", { name: "Open chapter menu" }).click();
    const library = page.getByRole("dialog", { name: "Library" });
    await expect(library).toBeVisible();
    await library.getByRole("link", { name: "Hanuman Chalisa", exact: true }).click();
    await expect(page).toHaveURL(/\/hanuman-chalisa$/, { timeout: 30_000 });

    await page.goto("/bhagavad-gita/2/47");
    await page.getByRole("button", { name: "Contents" }).click();
    const contents = page.getByRole("dialog", { name: "Navigate" });
    await expect(contents).toBeVisible();
    await contents.getByRole("link", { name: "Verse 48" }).click();
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/48$/, { timeout: 30_000 });
  });

  test("swipes between verses", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Touch-only interaction");
    await page.goto("/bhagavad-gita/2/47");
    await page.locator("article").evaluate((element) => {
      const start = new Touch({
        identifier: 1,
        target: element,
        clientX: 320,
        clientY: 300,
        pageX: 320,
        pageY: 300,
      });
      const end = new Touch({
        identifier: 1,
        target: element,
        clientX: 120,
        clientY: 305,
        pageX: 120,
        pageY: 305,
      });
      element.dispatchEvent(
        new TouchEvent("touchstart", { bubbles: true, cancelable: true, touches: [start] }),
      );
      element.dispatchEvent(
        new TouchEvent("touchend", {
          bubbles: true,
          cancelable: true,
          touches: [],
          changedTouches: [end],
        }),
      );
    });
    await expect(page).toHaveURL(/\/bhagavad-gita\/2\/48$/, { timeout: 30_000 });
  });
});
