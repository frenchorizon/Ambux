import { expect, test } from "@playwright/test";
import { clickAction, openPlanning, showTimeline } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("ambux.tour.v1", "1");
    localStorage.setItem("ambux.theme", "light");
  });
});

test("Échap ferme la feuille Chercher et afficher", async ({ page }) => {
  await openPlanning(page);
  await showTimeline(page);
  await clickAction(page, "Rechercher");
  const sheet = page.getByRole("dialog", { name: "Chercher et afficher" });
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
});

test("Échap ferme la feuille À contrôler, sans désélectionner la course", async ({ page }) => {
  await openPlanning(page);
  await showTimeline(page);
  const bar = page.locator("[data-transport-id]").first();
  await bar.scrollIntoViewIfNeeded();
  await bar.click();
  const selected = await bar.getAttribute("data-transport-id");
  await page.getByRole("button", { name: /^À contrôler, \d+$/ }).click();
  const sheet = page.getByRole("dialog", { name: /À contrôler/ });
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  await expect(page.locator(`[data-transport-id="${selected}"]`)).toHaveClass(/is-selected/);
});
