import { expect, test } from "@playwright/test";
import { openPlanning, showTimeline } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("ambux.tour.v1", "1");
    localStorage.setItem("ambux.theme", "dark");
    localStorage.setItem("ambux.routing", "estimate");
  });
});

for (const theme of ["dark", "light"]) {
  test(`timeline défilée : la colonne des équipages reste opaque (${theme})`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem("ambux.theme", t), theme);
    await openPlanning(page);
    await showTimeline(page);
    const scroll = page.locator(".gantt-scroll");
    await scroll.evaluate((node) => {
      node.scrollLeft = 700;
    });
    await expect.poll(() => scroll.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);

    const backgrounds = await page
      .locator(".da-gantt-crew, .da-gantt-crewhead")
      .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).backgroundColor));
    expect(backgrounds.length).toBeGreaterThan(1);
    for (const bg of backgrounds) {
      const alpha = bg.startsWith("rgba") ? Number(bg.split(",")[3].replace(")", "")) : 1;
      expect(alpha, `fond ${bg}`).toBe(1);
    }

    // Aucune course ne doit se peindre au-dessus de la colonne collée à gauche.
    const covered = await page.evaluate(() => {
      let checked = 0;
      const bad: string[] = [];
      for (const row of document.querySelectorAll(".da-gantt-row")) {
        const crew = row.querySelector(".da-gantt-crew");
        if (!crew) continue;
        const c = crew.getBoundingClientRect();
        for (const block of row.querySelectorAll(".gantt-block")) {
          const b = block.getBoundingClientRect();
          if (b.left >= c.right - 4 || b.right <= c.left + 4) continue;
          const y = b.top + b.height / 2;
          for (const x of [c.left + 6, (Math.max(b.left, c.left) + Math.min(b.right, c.right)) / 2, c.right - 6]) {
            if (x <= b.left || x >= b.right || x >= c.right) continue;
            checked++;
            const top = document.elementFromPoint(x, y);
            if (!top || !crew.contains(top)) bad.push(`${Math.round(x)},${Math.round(y)}:${top?.className ?? ""}`);
          }
        }
      }
      return { checked, bad };
    });
    expect(covered.checked).toBeGreaterThan(0);
    expect(covered.bad).toEqual([]);
  });
}
