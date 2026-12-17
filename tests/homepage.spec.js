
import { test, expect } from "@playwright/test";

test("homepage dapat dibuka dengan benar", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("body")).toBeVisible();

  const pageContent = await page.locator("body").innerText();

  expect(pageContent.trim().length).toBeGreaterThan(0);
});
