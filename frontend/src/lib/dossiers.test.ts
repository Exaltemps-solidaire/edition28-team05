import { describe, expect, it } from "vitest";
import { DOSSIERS_EXEMPLE, filtrerParStatut, libelleStatut } from "./dossiers";

describe("filtrerParStatut", () => {
  it("retourne tous les dossiers pour 'tous'", () => {
    expect(filtrerParStatut(DOSSIERS_EXEMPLE, "tous")).toHaveLength(DOSSIERS_EXEMPLE.length);
  });

  it("filtre sur un statut donné", () => {
    const valides = filtrerParStatut(DOSSIERS_EXEMPLE, "valide");
    expect(valides.length).toBeGreaterThan(0);
    expect(valides.every((d) => d.statut === "valide")).toBe(true);
  });
});

describe("libelleStatut", () => {
  it("traduit chacun des 5 statuts possibles", () => {
    expect(libelleStatut("non-demarre")).toBe("Non démarré");
    expect(libelleStatut("en-cours")).toBe("En cours");
    expect(libelleStatut("envoye")).toBe("Dossier envoyé");
    expect(libelleStatut("valide")).toBe("Dossier validé");
    expect(libelleStatut("refuse")).toBe("Dossier refusé");
  });
});
