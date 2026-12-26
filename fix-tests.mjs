// Jalankan di root proyek:  node fix-tests.mjs
// Mengganti 8 blok test (berdasarkan judul). File asli disalin ke *.bak
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";


const fixes = {
  "tests/navbar.spec.js": {
    "navbar tampil dengan seluruh menu navigasi": `
  test("navbar tampil dengan seluruh menu navigasi", async ({ page }) => {
    const navigation = page.getByRole("navigation", { name: "Primary navigation" });
    await expect(navigation).toBeVisible();

    for (const name of ["About", "Skills", "Work", "Contact"]) {
      await expect(navigation.getByRole("link", { name })).toBeVisible();
    }

    await expect(
      page.getByRole("banner").getByRole("link", { name: /Download CV/ })
    ).toBeVisible();
  });`,
    "hamburger menu dapat dibuka dan ditutup": `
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
  });`,
    "memilih menu menutup hamburger navigation": `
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
  });`,
  },

  "tests/responsive.spec.js": {
    "hamburger menu tampil pada mobile": `
  test("hamburger menu tampil pada mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuToggle = page.getByRole("button", { name: "Open navigation menu" });
    await expect(menuToggle).toBeVisible();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  });`,
    "hamburger menu dapat dibuka dan ditutup": `
  test("hamburger menu dapat dibuka dan ditutup", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuToggle = page.getByRole("button", { name: /navigation menu$/ });
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  });`,
    "menu mobile dapat digunakan untuk navigasi": `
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
  });`,
    // Test ini "lulus palsu": .menu-toggle sudah tidak ada, jadi selalu hidden
    "hamburger menu tidak tampil pada desktop": `
  test("hamburger menu tidak tampil pada desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/");

    const menuToggle = page.locator('button[aria-controls="mobile-navigation"]');
    await expect(menuToggle).toHaveCount(1);
    await expect(menuToggle).toBeHidden();
  });`,
  },

  "tests/functional.spec.js": {
    "Contact Me memiliki tautan email yang benar": `
  test("Contact Me memiliki tautan email yang benar", async ({ page }) => {
    await page.goto("/");

    // Tombol "Contact Me" di hero mengarah ke section Contact
    await expect(
      page.locator("#home").getByRole("link", { name: "Contact Me" })
    ).toHaveAttribute("href", "#contact");

    // Tautan email ada di section Contact
    await expect(
      page.locator("#contact").getByRole("link", { name: "ajihadycandra@gmail.com" })
    ).toHaveAttribute("href", "mailto:ajihadycandra@gmail.com");
  });`,
  },
};

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let failed = false;

for (const [file, tests] of Object.entries(fixes)) {
  const original = readFileSync(file, "utf8");
  const eol = original.includes("\r\n") ? "\r\n" : "\n";
  let code = original.replace(/\r\n/g, "\n");

  for (const [title, body] of Object.entries(tests)) {
    // dari test("judul" sampai "});" pertama dengan indentasi yang sama
    const re = new RegExp(
      `^([ \\t]*)test\\(\\s*["']${esc(title)}["'][\\s\\S]*?\\n\\1\\}\\);`, "m"
    );
    if (!re.test(code)) {
      console.error(`TIDAK DITEMUKAN: ${file} -> ${title}`);
      failed = true;
      continue;
    }
    code = code.replace(re, () => body.slice(1));
    console.log(`diperbaiki: ${file} -> ${title}`);
  }

  copyFileSync(file, `${file}.bak`);
  writeFileSync(file, code.replace(/\n/g, eol));
}

process.exitCode = failed ? 1 : 0;
