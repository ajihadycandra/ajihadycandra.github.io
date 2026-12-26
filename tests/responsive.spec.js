
import { test, expect } from "@playwright/test";

const pages = [
  "/",
  "/projects/nextcluster",
  "/projects/nextapi",
  "/projects/bank-jago",
  "/projects/krealogi",
];

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1366, height: 768 },
];

test.describe("Responsive Layout", () => {
  for (const viewport of viewports) {
    test(`tidak ada horizontal overflow pada ${viewport.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      for (const path of pages) {
        await page.goto(path);

        const hasHorizontalOverflow = await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
          );
        });

        expect(
          hasHorizontalOverflow,
          `Horizontal overflow ditemukan pada ${path} (${viewport.name})`
        ).toBe(false);
      }
    });
  }
});

test.describe("Mobile Navigation Responsive", () => {
  test("hamburger menu tampil pada mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuToggle = page.getByRole("button", { name: "Open navigation menu" });
    await expect(menuToggle).toBeVisible();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  });

  test("hamburger menu dapat dibuka dan ditutup", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuToggle = page.getByRole("button", { name: /navigation menu$/ });
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  });

  test("menu mobile dapat digunakan untuk navigasi", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuToggle = page.getByRole("button", { name: /navigation menu$/ });
    await menuToggle.click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Work" })
      .click();

    await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(/#projects$/);
  });
});

test.describe("Desktop Navigation Responsive", () => {
  test("hamburger menu tidak tampil pada desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/");

    const menuToggle = page.locator('button[aria-controls="mobile-navigation"]');
    await expect(menuToggle).toHaveCount(1);
    await expect(menuToggle).toBeHidden();
  });
});
