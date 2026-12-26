
import { test, expect } from "@playwright/test";

test.describe("Navbar Functional Testing", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("navbar tampil dengan seluruh menu navigasi", async ({ page }) => {
    const navigation = page.getByRole("navigation", { name: "Primary navigation" });
    await expect(navigation).toBeVisible();

    for (const name of ["About", "Skills", "Work", "Contact"]) {
      await expect(navigation.getByRole("link", { name })).toBeVisible();
    }

    await expect(
      page.getByRole("banner").getByRole("link", { name: /Download CV/ })
    ).toBeVisible();
  });

  test("menu aktif berubah ketika navigasi dipilih", async ({ page }) => {
    const navigation = page.getByRole("navigation", {
      name: "Primary navigation",
    });

    const aboutLink = navigation.getByRole("link", {
      name: "About",
    });

    await aboutLink.click();

    await expect(aboutLink).toHaveAttribute(
      "aria-current",
      "location"
    );

    await expect(page).toHaveURL(/#about$/);
  });

  test("brand mengarahkan pengguna ke Home", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    await page.getByRole("link", { name: "AJI H.C." }).click();

    await expect(page).toHaveURL(/\/#home$/);
  });

test("Download CV memiliki file PDF yang valid", async ({ page }) => {
  const cvLink = page.getByRole("link", {
    name: "Download CV",
  });

  // Validasi atribut link
  await expect(cvLink).toHaveAttribute(
    "href",
    "/documents/Aji-Hady-Candra-CV.pdf"
  );

  await expect(cvLink).toHaveAttribute(
    "download",
    "Aji-Hady-Candra-CV.pdf"
  );

  // Validasi file PDF di server
  const response = await page.request.get(
    "/documents/Aji-Hady-Candra-CV.pdf"
  );

  expect(response.status()).toBe(200);

  expect(response.headers()["content-type"]).toContain(
    "application/pdf"
  );

  // Validasi isi file PDF
  const buffer = await response.body();

  expect(buffer.length).toBeGreaterThan(0);
  expect(buffer.subarray(0, 5).toString()).toBe("%PDF-");
});

  test("Dark/Light Mode dapat diganti", async ({ page }) => {
    const themeButton = page.getByRole("button", {
      name: /Switch to .* mode/,
    });

    const initialTheme = await page.locator("html").getAttribute(
      "data-theme"
    );

    await themeButton.click();

    const expectedTheme =
      initialTheme === "dark" ? "light" : "dark";

    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      expectedTheme
    );

    await expect(themeButton).toHaveAttribute(
      "aria-pressed",
      String(expectedTheme === "dark")
    );
  });
});

test.describe("Mobile Navigation Testing", () => {
  test.use({
    viewport: { width: 390, height: 844 },
  });

  test("hamburger menu dapat dibuka dan ditutup", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: /navigation menu$/ });
    const navigation = page.getByRole("navigation", { name: "Mobile navigation" });

    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(menuButton).toHaveAccessibleName("Close navigation menu");
    await expect(navigation).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(menuButton).toHaveAccessibleName("Open navigation menu");
    await expect(navigation).toBeHidden();
  });

  test("memilih menu menutup hamburger navigation", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: /navigation menu$/ });
    await menuButton.click();

    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Work" })
      .click();

    await expect(page).toHaveURL(/#projects$/);
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
