export type Persona = {
  id: string;
  nom: string;
  role: string;
};

export const PERSONAS: Persona[] = [
  { id: "tresoriere", nom: "Camille", role: "Trésorière" },
  { id: "fondateur", nom: "Marc", role: "Fondateur" },
  { id: "benevole", nom: "Sophie", role: "Bénévole du CA" },
];

export type Urgence = {
  delaiJours: number;
  dateEcheance: string;
  nom: string;
  montant: string;
  statut: string;
};

export const DONNEES_EXEMPLE = {
  objectifAnnuel: 40000,
  montantAtteint: 22000,
  dossiersEnCours: 4,
  urgences: [
    {
      delaiJours: 8,
      dateEcheance: "14 janvier",
      nom: "FDVA – Fonctionnement",
      montant: "Jusqu'à 5 000 € · Dossier en cours",
      statut: "en cours",
    },
    {
      delaiJours: 21,
      dateEcheance: "27 janvier",
      nom: "Ville d'Aix – Sport adapté",
      montant: "Jusqu'à 4 000 € · Non démarré",
      statut: "non démarré",
    },
  ] as Urgence[],
  actions: [
    "Finaliser le bilan d'activités pour le FDVA",
    "Démarrer le dossier Ville d'Aix – Sport adapté",
    "Consulter les nouveaux financeurs éligibles",
  ] as string[],
  financeursEligibles: 12,
};

/** Pourcentage de l'objectif annuel déjà atteint, borné à [0, 100]. */
export function calculerProgression(montantAtteint: number, objectifAnnuel: number): number {
  if (objectifAnnuel <= 0) return 0;
  const pourcentage = (montantAtteint / objectifAnnuel) * 100;
  return Math.max(0, Math.min(100, Math.round(pourcentage)));
}

/** Montant restant à trouver pour atteindre l'objectif annuel, jamais négatif. */
export function calculerRestant(montantAtteint: number, objectifAnnuel: number): number {
  return Math.max(0, objectifAnnuel - montantAtteint);
}

/** Classe le badge de délai : rouge si urgent (≤10 jours), orange sinon. */
export function badgeDelai(delaiJours: number): "rouge" | "orange" {
  return delaiJours <= 10 ? "rouge" : "orange";
}

export function formaterMontant(montant: number): string {
  return `${montant.toLocaleString("fr-FR")} €`;
}
