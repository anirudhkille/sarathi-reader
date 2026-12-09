import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, "page should not scroll horizontally").toBeLessThanOrEqual(1);
}

export async function openSettings(page: Page) {
  await page.getByRole("button", { name: "Reading settings" }).click();
  await expect(page.getByRole("heading", { name: "Reading settings" })).toBeVisible();
}

export async function expectVerse(page: Page, reference: string) {
  await expect(page.locator("#verse-reference")).toHaveText(reference);
  await expect(page.getByRole("button", { name: /^Saved$|^Bookmark$/ })).toBeVisible();
}
