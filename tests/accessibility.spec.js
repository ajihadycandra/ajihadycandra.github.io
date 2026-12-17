
import { test, expect } from "@playwright/test";

const pages = [
  "/",
  "/projects/nextcluster",
  "/projects/nextapi",
  "/projects/bank-jago",
  "/projects/krealogi",
];

test.describe("Accessibility - Basic Checks", () => {
  for (const path of pages) {
    test(`halaman ${path} memiliki heading utama`, async ({ page }) => {
      await page.goto(path);

      const mainHeading = page.getByRole("heading", { level: 1 });

      await expect(mainHeading.first()).toBeVisible();
      await expect(mainHeading).not.toHaveCount(0);
    });

    test(`gambar pada ${path} memiliki atribut alt`, async ({ page }) => {
      await page.goto(path);

      const images = await page.locator("img").evaluateAll((elements) =>
        elements.map((image) => ({
          src: image.getAttribute("src"),
          hasAlt: image.hasAttribute("alt"),
        }))
      );

      for (const image of images) {
        expect(
          image.hasAlt,
          `Gambar tidak memiliki atribut alt: ${image.src}`
        ).toBe(true);
      }
    });

    test(`tombol pada ${path} memiliki accessible name`, async ({ page }) => {
      await page.goto(path);

      const buttons = page.locator("button:visible");
      const count = await buttons.count();

      for (let i = 0; i < count; i++) {
        await expect(buttons.nth(i)).toHaveAccessibleName(/.+/);
      }
    });

    test(`link pada ${path} memiliki accessible name`, async ({ page }) => {
      await page.goto(path);

      const links = page.locator("a:visible");
      const count = await links.count();

      for (let i = 0; i < count; i++) {
        await expect(links.nth(i)).toHaveAccessibleName(/.+/);
      }
    });
  }
});

test.describe("Accessibility - Keyboard Navigation", () => {
  test("Lightbox dapat dibuka menggunakan keyboard", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(
      ".screen-media img.lightbox-trigger"
    ).first();

    await expect(image).toBeVisible();
    await image.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog", {
      name: "Case study image viewer",
    });

    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: "Close image viewer" })
    ).toBeFocused();
  });

  test("Lightbox dapat ditutup menggunakan Escape dan fokus kembali", async ({
    page,
  }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(
      ".screen-media img.lightbox-trigger"
    ).first();

    await image.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog", {
      name: "Case study image viewer",
    });

    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(dialog).toHaveCount(0);
    await expect(image).toBeFocused();
  });
});
