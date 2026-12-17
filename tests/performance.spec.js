
import { test, expect } from "@playwright/test";

test.describe("Performance Testing - Portfolio", () => {
  test("homepage dapat dimuat dengan baik", async ({ page }) => {
    const response = await page.goto("/");

    expect(response).not.toBeNull();
    expect(response.status()).toBe(200);

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toBeVisible();
  });

  test("semua halaman project dapat dimuat dengan baik", async ({ page }) => {
    const projects = [
      "nextcluster",
      "nextapi",
      "bank-jago",
      "krealogi",
    ];

    for (const slug of projects) {
      const response = await page.goto(`/projects/${slug}`);

      expect(response, `Response ${slug}`).not.toBeNull();
      expect(response.status(), `Status ${slug}`).toBe(200);

      await expect(
        page.locator(".case-study-hero h1")
      ).toBeVisible();
    }
  });

  test("tidak ada gambar yang gagal dimuat", async ({ page }) => {
    const failedImages = [];

    page.on("requestfailed", (request) => {
      if (/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(request.url())) {
        failedImages.push(request.url());
      }
    });

    await page.goto("/");
    await page.locator("img").first().waitFor();

    await page.evaluate(async () => {
      await Promise.all(
        Array.from(document.images).map((image) => {
          if (image.complete) return Promise.resolve();

          return new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          });
        })
      );
    });

    expect(failedImages).toEqual([]);
  });

  test("tidak ada JavaScript error pada homepage", async ({ page }) => {
    const errors = [];

    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    expect(errors).toEqual([]);
  });

  test("navigasi antarproject tidak menyebabkan JavaScript error", async ({
    page,
  }) => {
    const errors = [];

    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    const projects = [
      "nextcluster",
      "nextapi",
      "bank-jago",
      "krealogi",
    ];

    for (const slug of projects) {
      await page.goto(`/projects/${slug}`);

      await expect(
        page.locator(".case-study-hero h1")
      ).toBeVisible();
    }

    expect(errors).toEqual([]);
  });
});
