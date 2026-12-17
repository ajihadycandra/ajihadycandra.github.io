
import { test, expect } from "@playwright/test";

const projects = [
  { slug: "nextcluster", title: "NextCluster" },
  { slug: "nextapi", title: "NextAPI" },
  { slug: "bank-jago", title: "Jago Last Wish" },
  { slug: "krealogi", title: "Krealogi" },
];

test.describe("Case Study Navigation", () => {
  test("semua halaman project dapat dibuka", async ({ page }) => {
    for (const project of projects) {
      await page.goto(`/projects/${project.slug}`);

      await expect(
        page.locator(".case-study-hero h1")
      ).toBeVisible();

      await expect(
        page.locator(".case-study-hero h1")
      ).toContainText(project.title);
    }
  });

  test("halaman project memiliki navigasi section", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const navigation = page.getByRole("navigation", {
      name: "Case study sections",
    });

    await expect(navigation).toBeVisible();

    const links = navigation.locator("a");

    await expect(links).not.toHaveCount(0);

    const firstLink = links.first();
    const targetId = await firstLink.getAttribute("href");

    expect(targetId).toMatch(/^#/);

    await firstLink.click();

    await expect(page).toHaveURL(
      new RegExp(`${targetId.replace("#", "\\#")}$`)
    );
  });

  test("Back to Projects mengarah ke section Projects", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    await page.getByRole("link", {
      name: /Back to Projects/i,
    }).click();

    await expect(page).toHaveURL(/#projects$/);
  });

  test("footer menyediakan navigasi antarproject", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const footer = page.getByRole("navigation", {
      name: "Case study navigation",
    });

    await expect(footer).toBeVisible();

    await expect(
      footer.getByRole("link", { name: /Previous Project/i })
    ).toBeVisible();

    await expect(
      footer.getByRole("link", { name: /Next Project/i })
    ).toBeVisible();
  });

  test("slug project tidak dikenal menampilkan Project Not Found", async ({ page }) => {
    await page.goto("/projects/project-tidak-ada");

    await expect(
      page.getByRole("heading", { name: "Project Not Found" })
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /Back to Portfolio/i })
    ).toBeVisible();
  });
});

test.describe("Case Study Lightbox", () => {
  test("gambar dapat membuka Lightbox", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(".screen-media img.lightbox-trigger").first();

    await expect(image).toBeVisible();
    await image.click();

    const dialog = page.getByRole("dialog", {
      name: "Case study image viewer",
    });

    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: "Close image viewer" })
    ).toBeVisible();
  });

  test("Escape menutup Lightbox", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(".screen-media img.lightbox-trigger").first();

    await image.click();

    await expect(
      page.getByRole("dialog", { name: "Case study image viewer" })
    ).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(
      page.getByRole("dialog", { name: "Case study image viewer" })
    ).toHaveCount(0);
  });

  test("tombol Next dan Previous berpindah gambar", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(".screen-media img.lightbox-trigger").first();

    await image.click();

    const dialog = page.getByRole("dialog", {
      name: "Case study image viewer",
    });

    await expect(dialog.locator("figcaption")).toHaveText("1 / " + await page.locator(".lightbox-trigger").count());

    await dialog.getByRole("button", { name: "Next image" }).click();

    await expect(dialog.locator("figcaption")).toHaveText("2 / " + await page.locator(".lightbox-trigger").count());

    await dialog.getByRole("button", { name: "Previous image" }).click();

    await expect(dialog.locator("figcaption")).toHaveText("1 / " + await page.locator(".lightbox-trigger").count());
  });

  test("fokus kembali ke gambar setelah Lightbox ditutup", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(".screen-media img.lightbox-trigger").first();

    await image.click();

    await page.keyboard.press("Escape");

    await expect(image).toBeFocused();
  });
});
