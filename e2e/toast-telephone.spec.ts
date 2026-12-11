import { expect, test } from "@playwright/test";
import { openMenu, openPlanning, showTimeline } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("ambux.tour.v1", "1");
    localStorage.setItem("ambux.theme", "dark");
  });
});

test("sur téléphone, le toast ne couvre ni la règle des heures ni les équipages du Gantt", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "desktop", "La barre d'onglets du bas n'existe qu'en dessous de 1025 px.");
  await openPlanning(page);
  await showTimeline(page);
  await page
    .getByRole("status")
    .waitFor({ state: "hidden", timeout: 8_000 })
    .catch(() => undefined);
  await openMenu(page, "Annuler");

  const toast = page.getByRole("status");
  await expect(toast).toContainText("Modification annulée.");
  const toastBox = await toast.locator("div").first().boundingBox();
  const navBox = await page.locator("nav.shell-tabs").boundingBox();
  const rulerBox = await page.getByText("Équipage", { exact: true }).boundingBox();
  const lastTrack = await page.locator("[data-track]").last().boundingBox();
  expect(toastBox).not.toBeNull();
  expect(navBox).not.toBeNull();
  expect(rulerBox).not.toBeNull();
  expect(lastTrack).not.toBeNull();

  // Posé juste au-dessus de la barre d'onglets…
  expect(toastBox!.y + toastBox!.height).toBeLessThanOrEqual(navBox!.y);
  // …donc sous la règle des heures et sous la dernière ligne d'équipage de l'exemple.
  expect(toastBox!.y).toBeGreaterThan(rulerBox!.y + rulerBox!.height);
  expect(toastBox!.y).toBeGreaterThanOrEqual(lastTrack!.y + lastTrack!.height);
});
