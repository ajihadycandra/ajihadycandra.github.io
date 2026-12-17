
import { test, expect } from "@playwright/test";

const projects = [
  {
    slug: "nextcluster",
    title: "NextCluster",
  },
  {
    slug: "nextapi",
    title: "NextAPI",
  },
  {
    slug: "bank-jago",
    title: "Jago Last Wish",
  },
  {
    slug: "krealogi",
    title: "Krealogi",
  },
];

test.describe("Project Detail Pages", () => {
  for (const project of projects) {
    test(`${project.title} page loads correctly`, async ({ page }) => {
      await page.goto(`/projects/${project.slug}`);

      await expect(page.locator("h1").first()).toBeVisible();

      await expect(page.locator("h1").first()).toContainText(
        project.title
      );

      await expect(page.locator("body")).not.toContainText(
        "Project Not Found"
      );
    });
  }
});
