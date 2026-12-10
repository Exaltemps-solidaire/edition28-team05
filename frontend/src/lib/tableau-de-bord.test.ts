import { describe, expect, it } from "vitest";
import { badgeDelai, calculerProgression, calculerRestant } from "./tableau-de-bord";

describe("calculerProgression", () => {
  it("calcule le pourcentage atteint de l'objectif annuel", () => {
    expect(calculerProgression(22000, 40000)).toBe(55);
  });

  it("ne dépasse jamais 100 même si le montant atteint dépasse l'objectif", () => {
    expect(calculerProgression(50000, 40000)).toBe(100);
  });
});

describe("calculerRestant", () => {
  it("calcule le montant restant à trouver", () => {
    expect(calculerRestant(22000, 40000)).toBe(18000);
  });

  it("ne descend jamais sous zéro", () => {
    expect(calculerRestant(50000, 40000)).toBe(0);
  });
});

describe("badgeDelai", () => {
  it("classe en rouge une échéance à 8 jours", () => {
    expect(badgeDelai(8)).toBe("rouge");
  });

  it("classe en orange une échéance à 21 jours", () => {
    expect(badgeDelai(21)).toBe("orange");
  });
});
