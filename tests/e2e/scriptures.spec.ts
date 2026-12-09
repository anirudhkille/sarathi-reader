import { expect, test } from "@playwright/test";

test.describe("multi-scripture readers", () => {
  test("reads Ashtavakra Gita and Ramcharitmanas", async ({ page }) => {
    await page.goto("/ashtavakra-gita/1/1");
    await expect(page.locator("#verse-reference")).toBeVisible();
    await expect(page.locator('[lang="sa"]').first()).toBeVisible();

    await page.goto("/ramcharitmanas/1");
    await expect(page.locator('a[href="/ramcharitmanas/1/1"]')).toBeVisible();
    await expect(
      page.getByText(/original language|translation not available/i).first(),
    ).toBeVisible();
  });

  test("runs the Hanuman Chalisa recitation controls", async ({ page }) => {
    await page.goto("/hanuman-chalisa");
    await expect(page.getByRole("heading", { name: "Hanuman Chalisa", level: 1 })).toBeVisible();
    await expect(page.locator("[data-verse]")).toHaveCount(43);

    await page.getByRole("button", { name: "Recite", exact: true }).click();
    await expect(page.getByRole("button", { name: "Pause", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Pause", exact: true }).click();
    await expect(page.getByRole("button", { name: "Recite", exact: true })).toBeVisible();
  });
});
