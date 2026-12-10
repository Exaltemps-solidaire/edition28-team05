import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je choisis mon rôle : la trésorière", async () => {
    await expect(page.getByText("Qui êtes-vous ?")).toBeVisible();
    await page.getByRole("button", { name: /Trésorière/ }).click();
  });

  await test.step("J'arrive sur le tableau de bord de Phénix", async () => {
    await expect(page.getByText("OBJECTIF ANNUEL 2026")).toBeVisible();
    await expect(page.getByText("Échéances urgentes")).toBeVisible();
  });
});
