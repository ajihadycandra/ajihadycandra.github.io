
import { test, expect } from "@playwright/test";

test.describe("Functional Testing - Portfolio", () => {

  // ==========================================
  // 1. NAVIGATION & PROJECT TESTING
  // ==========================================

  test("logo mengarahkan pengguna ke homepage", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const logo = page.locator(".site-header a").first();

    await expect(logo).toBeVisible();
    await logo.click();

    await expect(page).toHaveURL(/\/#home$/);
  });

  test("navigasi Projects mengarah ke section Projects", async ({ page }) => {
    await page.goto("/");

    const projectsLink = page.locator(
      '.site-header a[href*="#projects"]'
    ).first();

    await expect(projectsLink).toBeVisible();
    await projectsLink.click();

    await expect(page).toHaveURL(/#projects$/);
  });

  test("Project Card membuka halaman detail yang benar", async ({ page }) => {
    await page.goto("/");

    const projectCard = page.locator(
      '.project-card-link[href="/projects/nextcluster"]'
    );

    await expect(projectCard).toBeVisible();
    await projectCard.click();

    await expect(page).toHaveURL("/projects/nextcluster");

    await expect(
      page.locator(".case-study-hero h1")
    ).toContainText("NextCluster");
  });

  test("Previous Project berfungsi", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const previousLink = page.locator(
      ".case-study-footer .footer-nav-link"
    ).first();

    await expect(previousLink).toBeVisible();
    await previousLink.click();

    await expect(page).toHaveURL("/projects/krealogi");
  });

  test("Next Project berfungsi", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const nextLink = page.locator(
      ".footer-nav-link--next"
    );

    await expect(nextLink).toBeVisible();
    await nextLink.click();

    await expect(page).toHaveURL("/projects/nextapi");
  });

  test("Back to Projects mengarah ke homepage", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    await page.getByRole("link", {
      name: /Back to Projects/i,
    }).click();

    await expect(page).toHaveURL(/#projects$/);
  });

  test("CV memiliki file PDF yang dapat diakses", async ({ page }) => {
    await page.goto("/");

    const cvLink = page.locator(
      'a[href*="Aji-Hady-Candra-CV.pdf"]'
    );

    await expect(cvLink.first()).toBeAttached();

    const response = await page.request.get(
      "/documents/Aji-Hady-Candra-CV.pdf"
    );

    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain(
      "application/pdf"
    );
  });


  // ==========================================
  // 2. THEME & CONTACT TESTING
  // ==========================================

  test("Dark Mode dapat diaktifkan dan dinonaktifkan", async ({ page }) => {
    await page.goto("/");

    const themeButton = page.getByRole("button", {
      name: "Switch to dark mode",
    });

    await expect(themeButton).toBeVisible();

    // Aktifkan Dark Mode
    await themeButton.click();

    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "dark"
    );

    // Kembalikan ke Light Mode
    await page.getByRole("button", {
      name: "Switch to light mode",
    }).click();

    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "light"
    );
  });

  test("Navigasi Contact mengarah ke section Contact", async ({ page }) => {
    await page.goto("/");

    const contactLink = page.locator(
      '.site-header a[href*="#contact"]'
    );

    await contactLink.click();

    await expect(page).toHaveURL(/#contact$/);
  });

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
  });

  test("LinkedIn Profile memiliki URL yang benar", async ({ page }) => {
    await page.goto("/");

    const linkedinLink = page.getByRole("link", {
      name: "LinkedIn Profile",
    });

    await expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/ajihadycandra/"
    );
  });


  // ==========================================
  // 3. LIGHTBOX TESTING
  // ==========================================

  test("Lightbox dapat dibuka dan ditutup melalui tombol Close", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(".lightbox-trigger").first();

    await expect(image).toBeVisible();
    await image.click();

    const dialog = page.getByRole("dialog", {
      name: "Case study image viewer",
    });

    await expect(dialog).toBeVisible();

    await page.getByRole("button", {
      name: "Close image viewer",
    }).click();

    await expect(dialog).toHaveCount(0);
    await expect(image).toBeFocused();
  });

  test("Lightbox dapat ditutup menggunakan tombol Escape", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const image = page.locator(".lightbox-trigger").first();

    await expect(image).toBeVisible();
    await image.click();

    await expect(page.getByRole("dialog")).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Tombol Previous dan Next dapat berpindah gambar", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const images = page.locator(".lightbox-trigger");

    // Tunggu sampai Lightbox selesai memasang trigger gambar
    await expect(images.first()).toBeVisible();

    const imageCount = await images.count();
    expect(imageCount).toBeGreaterThan(1);

    await images.first().click();

    const caption = page.locator(".lightbox figcaption");

    await expect(caption).toHaveText(/^1 \/ \d+$/);

    await page.getByRole("button", {
      name: "Next image",
    }).click();

    await expect(caption).toHaveText(/^2 \/ \d+$/);

    await page.getByRole("button", {
      name: "Previous image",
    }).click();

    await expect(caption).toHaveText(/^1 \/ \d+$/);
  });

  test("Keyboard Arrow Left dan Arrow Right dapat berpindah gambar", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const images = page.locator(".lightbox-trigger");

    // Tunggu sampai trigger gambar tersedia
    await expect(images.first()).toBeVisible();

    const imageCount = await images.count();
    expect(imageCount).toBeGreaterThan(1);

    await images.first().click();

    const caption = page.locator(".lightbox figcaption");

    await expect(caption).toHaveText(/^1 \/ \d+$/);

    await page.keyboard.press("ArrowRight");
    await expect(caption).toHaveText(/^2 \/ \d+$/);

    await page.keyboard.press("ArrowLeft");
    await expect(caption).toHaveText(/^1 \/ \d+$/);
  });


  // ==========================================
  // 4. CASE STUDY NAVIGATION TESTING
  // ==========================================

  test("Navigasi section case study ditampilkan", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const navigation = page.getByRole("navigation", {
      name: "Case study sections",
    });

    await expect(navigation).toBeVisible();

    const links = navigation.getByRole("link");

    expect(await links.count()).toBeGreaterThan(0);
  });

  test("Klik navigasi section mengubah URL hash", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const navigation = page.getByRole("navigation", {
      name: "Case study sections",
    });

    const firstLink = navigation.getByRole("link").nth(1);

    await expect(firstLink).toBeVisible();

    const targetId = await firstLink.getAttribute("href");

    await firstLink.click();

    await expect(page).toHaveURL(
      new RegExp(`${targetId.replace("#", "#")}$`)
    );
  });

  test("Navigasi section memiliki penanda section aktif", async ({ page }) => {
    await page.goto("/projects/nextcluster");

    const navigation = page.getByRole("navigation", {
      name: "Case study sections",
    });

    await expect(
      navigation.locator('a[aria-current="location"]').first()
    ).toBeVisible();
  });

});
