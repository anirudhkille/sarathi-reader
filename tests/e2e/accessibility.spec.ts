import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { name: "home", path: "/" },
  { name: "chapter", path: "/bhagavad-gita/2" },
  { name: "verse", path: "/bhagavad-gita/2/47" },
  { name: "search", path: "/search" },
  { name: "bookmarks", path: "/bookmarks" },
];

for (const target of pages) {
  test(`${target.name} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(target.path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    const failures = results.violations
      .filter((violation) => violation.impact === "serious" || violation.impact === "critical")
      .map(
        (violation) =>
          `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`,
      );
    expect(failures).toEqual([]);
  });
}
