export type NiveauScore = "haut" | "moyen" | "bas";

export type Critere = { icone: "✅" | "⚠️" | "❓" | "❌"; texte: string };

export type Financeur = {
  id: string;
  nom: string;
  typologie: string;
  meta: string;
  tags: string[];
  score: number;
  criteres: Critere[];
  echeance: string;
  documents: { nom: string; disponible: boolean }[];
};

export const AVERTISSEMENT_SOURCE = "Critères et montants à vérifier sur la source officielle";

const DOCUMENTS_EXEMPLE: Financeur["documents"] = [
  { nom: "Statuts de l'association", disponible: true },
  { nom: "Bilan comptable 2025", disponible: true },
  { nom: "Bilan d'activités 2025", disponible: false },
  { nom: "Délibération du bureau", disponible: true },
  { nom: "Formulaire CERFA (via Le Compte Asso)", disponible: false },
];

export const FINANCEURS: Financeur[] = [
  {
    id: "fdva",
    nom: "FDVA – Fonctionnement",
    typologie: "Public · National",
    meta: "jusqu'à 5 000 €",
    tags: ["Sport adapté", "Vie associative", "Clôture : 14 jan."],
    score: 85,
    echeance: "14 janvier 2027 (estimation)",
    criteres: [
      { icone: "✅", texte: "Association loi 1901" },
      { icone: "✅", texte: "Affiliée FFSA" },
      { icone: "⚠️", texte: "Nombre de bénévoles formés (à confirmer)" },
    ],
    documents: DOCUMENTS_EXEMPLE,
  },
  {
    id: "ville-aix",
    nom: "Ville d'Aix – Sport adapté",
    typologie: "Public · Local",
    meta: "jusqu'à 4 000 €",
    tags: ["Handicap", "Sport", "Clôture : 27 jan."],
    score: 80,
    echeance: "27 janvier 2027 (estimation)",
    criteres: [
      { icone: "✅", texte: "Domiciliée Pays d'Aix" },
      { icone: "✅", texte: "Activité sportive adaptée" },
      { icone: "⚠️", texte: "Dossier municipal à demander en mairie" },
    ],
    documents: DOCUMENTS_EXEMPLE,
  },
  {
    id: "departement-13",
    nom: "Département 13 – Handicap",
    typologie: "Public · Départemental",
    meta: "jusqu'à 6 000 €",
    tags: ["Inclusion", "Bouches-du-Rhône", "Clôture : 20 fév."],
    score: 78,
    echeance: "20 février 2027 (estimation)",
    criteres: [
      { icone: "✅", texte: "Public : handicap mental adulte" },
      { icone: "✅", texte: "Territoire : Bouches-du-Rhône" },
      { icone: "❓", texte: "Projet d'inclusion à formaliser" },
    ],
    documents: DOCUMENTS_EXEMPLE,
  },
  {
    id: "ans-psf",
    nom: "Agence nationale du Sport – PSF",
    typologie: "Public · National",
    meta: "montant variable",
    tags: ["FFSA affilié", "Sport fédéral", "Clôture : 15 mar."],
    score: 72,
    echeance: "15 mars 2027 (estimation)",
    criteres: [
      { icone: "✅", texte: "Affiliation FFSA active" },
      { icone: "⚠️", texte: "Projet sportif fédéral à jour (PSF)" },
      { icone: "❓", texte: "Nombre de licenciés à déclarer" },
    ],
    documents: DOCUMENTS_EXEMPLE,
  },
  {
    id: "fondation-de-france",
    nom: "Fondation de France – Sport & Handicap",
    typologie: "Fondation · National",
    meta: "jusqu'à 10 000 €",
    tags: ["Handicap mental", "Parrainage requis"],
    score: 55,
    echeance: "non communiquée",
    criteres: [
      { icone: "✅", texte: "Public : handicap mental" },
      { icone: "❌", texte: "Parrainage d'un salarié exigé – à identifier" },
      { icone: "⚠️", texte: "Dossier en ligne uniquement" },
    ],
    documents: DOCUMENTS_EXEMPLE,
  },
  {
    id: "fdj",
    nom: "FDJ – Mission sport solidaire",
    typologie: "Mécénat · National",
    meta: "jusqu'à 5 000 €",
    tags: ["Sport", "Inclusion", "Appel à dossiers"],
    score: 50,
    echeance: "non communiquée",
    criteres: [
      { icone: "✅", texte: "Sport et inclusion sociale" },
      { icone: "⚠️", texte: "Ouverture de l'appel à dossiers à confirmer" },
      { icone: "❓", texte: "Dossier déjà déposé en 2026 – renouvellement possible" },
    ],
    documents: DOCUMENTS_EXEMPLE,
  },
];

export function niveauScore(score: number): NiveauScore {
  if (score >= 70) return "haut";
  if (score >= 45) return "moyen";
  return "bas";
}

export function libelleNiveau(niveau: NiveauScore): string {
  if (niveau === "haut") return "🟢 Élevé";
  if (niveau === "moyen") return "🟡 Moyen";
  return "🔴 Bas";
}

export function trouverFinanceur(id: string): Financeur | undefined {
  return FINANCEURS.find((f) => f.id === id);
}

export type EligibiliteManuelle = "oui" | "non" | null;

export function libelleEligibilite(eligibilite: EligibiliteManuelle): string {
  if (eligibilite === "oui") return "Éligible";
  if (eligibilite === "non") return "Non éligible";
  return "Non défini";
}

export type Typologie = "Public" | "Fondation" | "Mécénat";

export function typologieDe(f: Financeur): Typologie | null {
  if (f.typologie.startsWith("Public")) return "Public";
  if (f.typologie.startsWith("Fondation")) return "Fondation";
  if (f.typologie.startsWith("Mécénat")) return "Mécénat";
  return null;
}

export type Tri = "score-desc" | "nom-asc";

export function trierFinanceurs(financeurs: Financeur[], tri: Tri): Financeur[] {
  const copie = [...financeurs];
  if (tri === "nom-asc") return copie.sort((a, b) => a.nom.localeCompare(b.nom));
  return copie.sort((a, b) => b.score - a.score);
}
