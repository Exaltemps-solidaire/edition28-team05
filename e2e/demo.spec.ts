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

  await test.step("J'ouvre la base de financeurs", async () => {
    await page.getByRole("button", { name: "Voir la base de financeurs →" }).click();
    await expect(page.getByText("FDVA – Fonctionnement")).toBeVisible();
  });

  await test.step("Je consulte la fiche d'un financeur", async () => {
    await page.getByRole("button", { name: /FDVA – Fonctionnement/ }).click();
    await expect(page.getByText("Score d'éligibilité Phénix")).toBeVisible();
    await expect(page.getByText("85 %")).toBeVisible();
  });

  await test.step("Je consulte mes dossiers et change le statut de celui du FDVA", async () => {
    await page.getByRole("button", { name: "← Base de financeurs" }).click();
    await page.getByRole("button", { name: "← Tableau de bord" }).click();
    await page.getByRole("button", { name: "🗂️ Mes dossiers" }).click();
    await page.getByRole("button", { name: /FDVA – Fonctionnement/ }).click();
    await page.getByRole("button", { name: "Dossier envoyé" }).click();
    await expect(page.getByRole("button", { name: "Dossier envoyé" })).toHaveClass(/statutChoixBtnActif/);
  });

  await test.step("Je consulte le calendrier, mon association et mes documents", async () => {
    await page.getByRole("button", { name: "← Mes dossiers" }).click();
    await page.getByRole("button", { name: "← Tableau de bord" }).click();
    await page.getByRole("button", { name: "📅 Calendrier" }).click();
    await expect(page.getByText("Calendrier des échéances")).toBeVisible();
    await page.getByRole("button", { name: "← Tableau de bord" }).click();
    await page.getByRole("button", { name: "🏛️ Mon association" }).click();
    await expect(page.getByText("Fiche identité Phénix")).toBeVisible();
    await page.getByRole("button", { name: "← Tableau de bord" }).click();
    await page.getByRole("button", { name: "📂 Mes documents" }).click();
    await expect(page.getByText("Documents tronc commun")).toBeVisible();
  });
});
