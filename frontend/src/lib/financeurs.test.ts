import { describe, expect, it } from "vitest";
import { AVERTISSEMENT_SOURCE, libelleNiveau, niveauScore } from "./financeurs";

describe("niveauScore", () => {
  it("classe un score élevé", () => {
    expect(niveauScore(85)).toBe("haut");
    expect(niveauScore(70)).toBe("haut");
  });

  it("classe un score moyen", () => {
    expect(niveauScore(55)).toBe("moyen");
    expect(niveauScore(45)).toBe("moyen");
  });

  it("classe un score bas", () => {
    expect(niveauScore(20)).toBe("bas");
  });
});

describe("libelleNiveau", () => {
  it("affiche toujours l'avertissement de vérification", () => {
    expect(AVERTISSEMENT_SOURCE).toMatch(/vérifier sur la source officielle/);
  });

  it("associe une pastille à chaque niveau", () => {
    expect(libelleNiveau("haut")).toContain("Élevé");
    expect(libelleNiveau("moyen")).toContain("Moyen");
    expect(libelleNiveau("bas")).toContain("Bas");
  });
});
