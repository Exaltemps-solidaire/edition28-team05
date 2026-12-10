export type StatutDossier =
  | "non-demarre"
  | "en-cours"
  | "envoye"
  | "valide"
  | "refuse";

export const STATUTS: { id: StatutDossier; libelle: string }[] = [
  { id: "non-demarre", libelle: "Non démarré" },
  { id: "en-cours", libelle: "En cours" },
  { id: "envoye", libelle: "Dossier envoyé" },
  { id: "valide", libelle: "Dossier validé" },
  { id: "refuse", libelle: "Dossier refusé" },
];

export type EtapeRetroplanning = { date: string; tache: string; fait: boolean };
export type DocumentDossier = { nom: string; disponible: boolean };

export type Dossier = {
  id: string;
  nom: string;
  financeurId: string | null;
  statut: StatutDossier;
  echeance: string;
  montant: string;
  retroplanning: EtapeRetroplanning[];
  documents: DocumentDossier[];
  notes: string;
};

export const DOSSIERS_EXEMPLE: Dossier[] = [
  {
    id: "fdva",
    nom: "FDVA – Fonctionnement",
    financeurId: "fdva",
    statut: "en-cours",
    echeance: "14 janvier 2027 · J–8",
    montant: "Jusqu'à 5 000 €",
    retroplanning: [
      { date: "20 déc.", tache: "Vérifier l'éligibilité sur Le Compte Asso", fait: true },
      { date: "02 jan.", tache: "Réunir les pièces administratives communes", fait: true },
      { date: "08 jan.", tache: "Finaliser le bilan d'activités 2025", fait: false },
      { date: "11 jan.", tache: "Remplir le formulaire CERFA sur Le Compte Asso", fait: false },
      { date: "13 jan.", tache: "Vérifier et soumettre le dossier complet", fait: false },
    ],
    documents: [
      { nom: "Statuts déposés en préfecture", disponible: true },
      { nom: "Bilan comptable 2025 signé", disponible: true },
      { nom: "PV de la dernière assemblée générale", disponible: true },
      { nom: "Bilan d'activités 2025", disponible: false },
      { nom: "CERFA 12156 (Le Compte Asso)", disponible: false },
    ],
    notes:
      "Dossier FDVA 2026 déjà bien avancé, bonne base à réutiliser. Vérifier le nombre de bénévoles formés pour 2025. Contacter la DDCS pour confirmer la date limite.",
  },
  {
    id: "ville-aix",
    nom: "Ville d'Aix – Sport adapté",
    financeurId: "ville-aix",
    statut: "non-demarre",
    echeance: "27 janvier 2027 · J–21",
    montant: "Jusqu'à 4 000 €",
    retroplanning: [],
    documents: [],
    notes: "",
  },
  {
    id: "departement-13",
    nom: "Département 13 – Handicap",
    financeurId: "departement-13",
    statut: "en-cours",
    echeance: "20 février 2027 · J–45",
    montant: "Jusqu'à 6 000 €",
    retroplanning: [],
    documents: [],
    notes: "",
  },
  {
    id: "ans-psf",
    nom: "Agence nationale du Sport – PSF",
    financeurId: "ans-psf",
    statut: "envoye",
    echeance: "15 mars 2027 · J–68",
    montant: "Montant variable",
    retroplanning: [],
    documents: [],
    notes: "",
  },
  {
    id: "fondation-de-france",
    nom: "Fondation de France",
    financeurId: "fondation-de-france",
    statut: "en-cours",
    echeance: "1 avril 2027 · J–85",
    montant: "Jusqu'à 10 000 €",
    retroplanning: [],
    documents: [],
    notes: "",
  },
  {
    id: "fdj",
    nom: "FDJ – Mission sport solidaire",
    financeurId: "fdj",
    statut: "valide",
    echeance: "Déposé : octobre 2026",
    montant: "5 000 € encaissés",
    retroplanning: [],
    documents: [],
    notes: "",
  },
  {
    id: "mecenat",
    nom: "Don entreprise – Mécénat",
    financeurId: null,
    statut: "valide",
    echeance: "Reçu : septembre 2026",
    montant: "10 000 € encaissés",
    retroplanning: [],
    documents: [],
    notes: "",
  },
];

export function libelleStatut(statut: StatutDossier): string {
  return STATUTS.find((s) => s.id === statut)?.libelle ?? statut;
}

export function filtrerParStatut(dossiers: Dossier[], statut: StatutDossier | "tous"): Dossier[] {
  if (statut === "tous") return dossiers;
  return dossiers.filter((d) => d.statut === statut);
}
