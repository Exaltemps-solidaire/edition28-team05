"use client";

import { useState } from "react";
import styles from "./page.module.css";
import {
  DOSSIERS_EXEMPLE,
  filtrerParStatut,
  libelleStatut,
  STATUTS,
  type Dossier,
  type StatutDossier,
} from "../lib/dossiers";
import {
  AVERTISSEMENT_SOURCE,
  FINANCEURS,
  libelleEligibilite,
  libelleNiveau,
  niveauScore,
  trierFinanceurs,
  trouverFinanceur,
  typologieDe,
  type EligibiliteManuelle,
  type Financeur,
  type Tri,
  type Typologie,
} from "../lib/financeurs";
import {
  badgeDelai,
  calculerProgression,
  calculerRestant,
  DONNEES_EXEMPLE,
  formaterMontant,
  PERSONAS,
  type Persona,
} from "../lib/tableau-de-bord";

type Ecran =
  | { nom: "dashboard" }
  | { nom: "financeurs" }
  | { nom: "fiche"; id: string }
  | { nom: "dossiers" }
  | { nom: "dossier"; id: string }
  | { nom: "calendrier" }
  | { nom: "identite" }
  | { nom: "documents" };

export default function Home() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [ecran, setEcran] = useState<Ecran>({ nom: "dashboard" });
  const [dossiers, setDossiers] = useState<Dossier[]>(DOSSIERS_EXEMPLE);
  const [eligibilites, setEligibilites] = useState<Record<string, EligibiliteManuelle>>({});

  const changerStatut = (id: string, statut: StatutDossier) => {
    setDossiers((ds) => ds.map((d) => (d.id === id ? { ...d, statut } : d)));
  };

  const changerEligibilite = (id: string, eligibilite: EligibiliteManuelle) => {
    setEligibilites((e) => ({ ...e, [id]: eligibilite }));
  };

  return (
    <div className={styles.phoneWrap}>
      <header className={styles.appHeader}>
        <img src="/logo.png" alt="Phénix" />
        <span className={styles.headerTitle}>Financements</span>
        {persona && (
          <button
            className={styles.changerRole}
            onClick={() => {
              setPersona(null);
              setEcran({ nom: "dashboard" });
            }}
          >
            Changer de rôle
          </button>
        )}
      </header>

      {!persona ? (
        <QuiEtesVous onChoisir={setPersona} />
      ) : ecran.nom === "dashboard" ? (
        <TableauDeBord persona={persona} onNaviguer={setEcran} />
      ) : ecran.nom === "financeurs" ? (
        <BaseDeFinanceurs
          eligibilites={eligibilites}
          onRetour={() => setEcran({ nom: "dashboard" })}
          onChoisir={(id) => setEcran({ nom: "fiche", id })}
        />
      ) : ecran.nom === "fiche" ? (
        <FicheFinanceur
          id={ecran.id}
          eligibilite={eligibilites[ecran.id] ?? null}
          onChangerEligibilite={(e) => changerEligibilite(ecran.id, e)}
          onRetour={() => setEcran({ nom: "financeurs" })}
        />
      ) : ecran.nom === "dossiers" ? (
        <SuiviDesDossiers
          dossiers={dossiers}
          onRetour={() => setEcran({ nom: "dashboard" })}
          onChoisir={(id) => setEcran({ nom: "dossier", id })}
        />
      ) : ecran.nom === "dossier" ? (
        <FicheDossier
          id={ecran.id}
          dossiers={dossiers}
          onChangerStatut={changerStatut}
          onRetour={() => setEcran({ nom: "dossiers" })}
          onVoirFinanceur={(financeurId) => setEcran({ nom: "fiche", id: financeurId })}
        />
      ) : ecran.nom === "calendrier" ? (
        <Calendrier dossiers={dossiers} onRetour={() => setEcran({ nom: "dashboard" })} />
      ) : ecran.nom === "identite" ? (
        <FicheIdentite onRetour={() => setEcran({ nom: "dashboard" })} />
      ) : (
        <MesDocuments onRetour={() => setEcran({ nom: "dashboard" })} />
      )}
    </div>
  );
}

function QuiEtesVous({ onChoisir }: { onChoisir: (p: Persona) => void }) {
  return (
    <div className={styles.content}>
      <h1 className={styles.titreEcran}>Qui êtes-vous ?</h1>
      <p>Choisissez la personne que vous incarnez.</p>
      <div className={styles.personaList}>
        {PERSONAS.map((p) => (
          <button key={p.id} className={styles.personaBtn} onClick={() => onChoisir(p)}>
            <span className={styles.personaNom}>{p.nom}</span>
            <span className={styles.personaRole}>{p.role}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function TableauDeBord({
  persona,
  onNaviguer,
}: {
  persona: Persona;
  onNaviguer: (e: Ecran) => void;
}) {
  const { objectifAnnuel, montantAtteint, dossiersEnCours, urgences, actions, financeursEligibles } =
    DONNEES_EXEMPLE;
  const progression = calculerProgression(montantAtteint, objectifAnnuel);
  const restant = calculerRestant(montantAtteint, objectifAnnuel);

  return (
    <div className={styles.content}>
      <p>Bonjour {persona.nom} ({persona.role})</p>

      <div className={styles.objectifBlock}>
        <div className={styles.objectifLabel}>🎯 OBJECTIF ANNUEL 2026</div>
        <div className={styles.objectifMontants}>
          <span className={styles.objectifActuel}>{formaterMontant(montantAtteint)}</span>
          <span className={styles.objectifCible}>sur {formaterMontant(objectifAnnuel)}</span>
        </div>
        <div className={styles.progressBarWrap}>
          <div className={styles.progressBarFill} style={{ width: `${progression}%` }} />
        </div>
        <div className={styles.objectifSub}>
          {formaterMontant(restant)} restants à trouver · {dossiersEnCours} dossiers en cours
        </div>
      </div>

      <div className={styles.statRow}>
        <div className={styles.statChip}>
          <div className={styles.statNum}>{urgences.length}</div>
          <div className={styles.statLabel}>Urgences
            <br />
            ce mois
          </div>
        </div>
        <div className={styles.statChip}>
          <div className={styles.statNum}>{dossiersEnCours}</div>
          <div className={styles.statLabel}>Dossiers
            <br />
            en cours
          </div>
        </div>
        <div className={styles.statChip}>
          <div className={styles.statNum}>{financeursEligibles}</div>
          <div className={styles.statLabel}>Financeurs
            <br />
            éligibles
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>⚠️ Échéances urgentes</div>
        {urgences.map((u) => (
          <div className={styles.urgenceItem} key={u.nom}>
            <div
              className={`${styles.badgeDelai} ${
                badgeDelai(u.delaiJours) === "rouge" ? styles.badgeRouge : styles.badgeOrange
              }`}
            >
              J–{u.delaiJours}
              <br />
              {u.dateEcheance}
            </div>
            <div>
              <div className={styles.urgenceNom}>{u.nom}</div>
              <div className={styles.urgenceMontant}>{u.montant}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>✅ Actions à prendre</div>
        {actions.map((action) => (
          <div className={styles.actionItem} key={action}>
            <span className={styles.actionPicto}>📄</span>
            <span className={styles.actionText}>{action}</span>
          </div>
        ))}
      </div>

      <button className={styles.lienFinanceurs} onClick={() => onNaviguer({ nom: "financeurs" })}>
        Voir la base de financeurs →
      </button>

      <div className={styles.navGrid}>
        <button className={styles.navCard} onClick={() => onNaviguer({ nom: "dossiers" })}>
          🗂️ Mes dossiers
        </button>
        <button className={styles.navCard} onClick={() => onNaviguer({ nom: "calendrier" })}>
          📅 Calendrier
        </button>
        <button className={styles.navCard} onClick={() => onNaviguer({ nom: "identite" })}>
          🏛️ Mon association
        </button>
        <button className={styles.navCard} onClick={() => onNaviguer({ nom: "documents" })}>
          📂 Mes documents
        </button>
      </div>
    </div>
  );
}

function BaseDeFinanceurs({
  eligibilites,
  onRetour,
  onChoisir,
}: {
  eligibilites: Record<string, EligibiliteManuelle>;
  onRetour: () => void;
  onChoisir: (id: string) => void;
}) {
  const [filtreTypologie, setFiltreTypologie] = useState<Typologie | "toutes">("toutes");
  const [tri, setTri] = useState<Tri>("score-desc");

  const visibles = trierFinanceurs(
    FINANCEURS.filter((f) => filtreTypologie === "toutes" || typologieDe(f) === filtreTypologie),
    tri,
  );

  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Tableau de bord
      </button>
      <h1 className={styles.titreEcran}>Base de financeurs</h1>
      <div className={styles.alertPill}>⚠️ {AVERTISSEMENT_SOURCE}</div>

      <div className={styles.statutTabs}>
        {(["toutes", "Public", "Fondation", "Mécénat"] as const).map((t) => (
          <button
            key={t}
            className={`${styles.statutTab} ${filtreTypologie === t ? styles.statutTabActive : ""}`}
            onClick={() => setFiltreTypologie(t)}
          >
            {t === "toutes" ? "Toutes" : t}
          </button>
        ))}
      </div>
      <div className={styles.statutTabs}>
        <button
          className={`${styles.statutTab} ${tri === "score-desc" ? styles.statutTabActive : ""}`}
          onClick={() => setTri("score-desc")}
        >
          Tri : score
        </button>
        <button
          className={`${styles.statutTab} ${tri === "nom-asc" ? styles.statutTabActive : ""}`}
          onClick={() => setTri("nom-asc")}
        >
          Tri : nom
        </button>
      </div>

      {visibles.map((f) => {
        const niveau = niveauScore(f.score);
        const eligibilite = eligibilites[f.id] ?? null;
        return (
          <button key={f.id} className={styles.financeurItem} onClick={() => onChoisir(f.id)}>
            <div className={styles.financeurHeader}>
              <span className={styles.financeurNom}>{f.nom}</span>
              <span
                className={`${styles.scoreBadge} ${
                  niveau === "haut"
                    ? styles.scoreHaut
                    : niveau === "moyen"
                      ? styles.scoreMoyen
                      : styles.scoreBas
                }`}
              >
                {libelleNiveau(niveau)}
              </span>
            </div>
            <div className={styles.financeurMeta}>
              {f.typologie} · {f.meta}
            </div>
            <div className={styles.financeurTags}>
              {f.tags.map((tag) => (
                <span className={styles.tag} key={tag}>
                  {tag}
                </span>
              ))}
              <span
                className={`${styles.tag} ${
                  eligibilite === "oui" ? styles.docOk : eligibilite === "non" ? styles.docManque : ""
                }`}
              >
                Éligibilité : {libelleEligibilite(eligibilite)}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FicheFinanceur({
  id,
  eligibilite,
  onChangerEligibilite,
  onRetour,
}: {
  id: string;
  eligibilite: EligibiliteManuelle;
  onChangerEligibilite: (e: EligibiliteManuelle) => void;
  onRetour: () => void;
}) {
  const financeur = trouverFinanceur(id);
  const [telechargement, setTelechargement] = useState<"idle" | "en-cours">("idle");

  if (!financeur) {
    return (
      <div className={styles.content}>
        <button className={styles.retour} onClick={onRetour}>
          ← Base de financeurs
        </button>
        <p>Financeur introuvable.</p>
      </div>
    );
  }

  const f: Financeur = financeur;

  const telechargerZip = async () => {
    setTelechargement("en-cours");
    const { default: JSZip } = await import("jszip");
    const zip = new JSZip();
    f.documents.forEach((d) => {
      zip.file(
        `${d.nom}.txt`,
        d.disponible
          ? `Pièce : ${d.nom}\nFinanceur : ${f.nom}\n(fichier d'exemple – à remplacer par le document réel)`
          : `Pièce manquante : ${d.nom}\nÀ finaliser avant envoi.`,
      );
    });
    const contenu = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(contenu);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dossier-${f.id}.zip`;
    a.click();
    URL.revokeObjectURL(url);
    setTelechargement("idle");
  };

  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Base de financeurs
      </button>
      <h1 className={styles.titreEcran}>{f.nom}</h1>
      <div className={styles.alertPill}>⚠️ Toutes les informations ci-dessous sont à vérifier sur la source officielle.</div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>🎯 Score d&apos;éligibilité Phénix</div>
        <div className={styles.scoreGrand}>{f.score} %</div>
        {f.criteres.map((c) => (
          <div className={styles.critereRow} key={c.texte}>
            <span>{c.icone}</span>
            <span>{c.texte}</span>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>ℹ️ Informations clés</div>
        <div className={styles.ficheLabel}>Type de financement</div>
        <div className={styles.ficheValue}>{f.typologie}</div>
        <div className={styles.ficheLabel}>Montant indicatif</div>
        <div className={styles.ficheValue}>{f.meta}</div>
        <div className={styles.ficheLabel}>Date limite de dépôt</div>
        <div className={styles.ficheValue}>{f.echeance}</div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>✅ Statut d&apos;éligibilité</div>
        <div className={styles.statutChoix}>
          {(
            [
              ["oui", "Éligible"],
              ["non", "Non éligible"],
              [null, "Non défini"],
            ] as [EligibiliteManuelle, string][]
          ).map(([valeur, libelle]) => (
            <button
              key={String(valeur)}
              className={`${styles.statutChoixBtn} ${eligibilite === valeur ? styles.statutChoixBtnActif : ""}`}
              onClick={() => onChangerEligibilite(valeur)}
            >
              {libelle}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>📋 Documents habituellement requis</div>
        {f.documents.map((d) => (
          <div className={styles.docRow} key={d.nom}>
            <span className={styles.docNom}>{d.nom}</span>
            <span className={d.disponible ? styles.docOk : styles.docManque}>
              {d.disponible ? "✓ Disponible" : "⚠ À finaliser"}
            </span>
          </div>
        ))}
        <button className={styles.lienFinanceurs} onClick={telechargerZip} disabled={telechargement === "en-cours"}>
          {telechargement === "en-cours" ? "Préparation..." : "⬇️ Télécharger le dossier (zip)"}
        </button>
      </div>
    </div>
  );
}

function pillStatut(statut: StatutDossier): string {
  if (statut === "en-cours") return styles.statutEnCours;
  if (statut === "valide") return styles.statutValide;
  if (statut === "refuse") return styles.statutRefuse;
  return styles.statutPill;
}

function SuiviDesDossiers({
  dossiers,
  onRetour,
  onChoisir,
}: {
  dossiers: Dossier[];
  onRetour: () => void;
  onChoisir: (id: string) => void;
}) {
  const [filtre, setFiltre] = useState<StatutDossier | "tous">("tous");
  const visibles = filtrerParStatut(dossiers, filtre);

  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Tableau de bord
      </button>
      <h1 className={styles.titreEcran}>Suivi des dossiers</h1>

      <div className={styles.statutTabs}>
        <button
          className={`${styles.statutTab} ${filtre === "tous" ? styles.statutTabActive : ""}`}
          onClick={() => setFiltre("tous")}
        >
          Tous ({dossiers.length})
        </button>
        {STATUTS.map((s) => (
          <button
            key={s.id}
            className={`${styles.statutTab} ${filtre === s.id ? styles.statutTabActive : ""}`}
            onClick={() => setFiltre(s.id)}
          >
            {s.libelle} ({dossiers.filter((d) => d.statut === s.id).length})
          </button>
        ))}
      </div>

      {visibles.map((d) => (
        <button key={d.id} className={styles.dossierItem} onClick={() => onChoisir(d.id)}>
          <div className={styles.dossierHeader}>
            <span className={styles.dossierNom}>{d.nom}</span>
            <span className={`${styles.statutPill} ${pillStatut(d.statut)}`}>{libelleStatut(d.statut)}</span>
          </div>
          <div className={styles.dossierMeta}>📅 {d.echeance}</div>
          <div className={styles.dossierMeta}>{d.montant}</div>
        </button>
      ))}
    </div>
  );
}

function FicheDossier({
  id,
  dossiers,
  onChangerStatut,
  onRetour,
  onVoirFinanceur,
}: {
  id: string;
  dossiers: Dossier[];
  onChangerStatut: (id: string, statut: StatutDossier) => void;
  onRetour: () => void;
  onVoirFinanceur: (financeurId: string) => void;
}) {
  const d = dossiers.find((x) => x.id === id);

  if (!d) {
    return (
      <div className={styles.content}>
        <button className={styles.retour} onClick={onRetour}>
          ← Mes dossiers
        </button>
        <p>Dossier introuvable.</p>
      </div>
    );
  }

  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Mes dossiers
      </button>
      <h1 className={styles.titreEcran}>{d.nom}</h1>
      <div className={styles.alertPill}>📅 {d.echeance}</div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>📌 Statut du dossier</div>
        <div className={styles.statutChoix}>
          {STATUTS.map((s) => (
            <button
              key={s.id}
              className={`${styles.statutChoixBtn} ${
                d.statut === s.id ? styles.statutChoixBtnActif : ""
              }`}
              onClick={() => onChangerStatut(d.id, s.id)}
            >
              {s.libelle}
            </button>
          ))}
        </div>
      </div>

      {d.retroplanning.length > 0 && (
        <div className={styles.card}>
          <div className={styles.cardTitle}>📅 Rétroplanning</div>
          {d.retroplanning.map((e) => (
            <div className={styles.retroRow} key={e.tache}>
              <span className={styles.retroDate}>{e.date}</span>
              <span className={e.fait ? styles.retroFait : undefined}>{e.tache}</span>
            </div>
          ))}
        </div>
      )}

      {d.documents.length > 0 && (
        <div className={styles.card}>
          <div className={styles.cardTitle}>📋 Documents du dossier</div>
          {d.documents.map((doc) => (
            <div className={styles.docRow} key={doc.nom}>
              <span className={styles.docNom}>{doc.nom}</span>
              <span className={doc.disponible ? styles.docOk : styles.docManque}>
                {doc.disponible ? "✓ Prêt" : "⚠ À finaliser"}
              </span>
            </div>
          ))}
        </div>
      )}

      {d.notes && (
        <div className={styles.card}>
          <div className={styles.cardTitle}>💬 Notes de la trésorière</div>
          <div className={styles.ficheValue}>{d.notes}</div>
        </div>
      )}

      {d.financeurId && (
        <button className={styles.lienFinanceurs} onClick={() => onVoirFinanceur(d.financeurId!)}>
          Voir la fiche du financeur
        </button>
      )}
    </div>
  );
}

function Calendrier({ dossiers, onRetour }: { dossiers: Dossier[]; onRetour: () => void }) {
  const aVenir = dossiers.filter((d) => d.statut !== "valide" && d.statut !== "refuse");

  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Tableau de bord
      </button>
      <h1 className={styles.titreEcran}>Calendrier des échéances</h1>

      <div className={styles.card}>
        <div className={styles.cardTitle}>Prochaines échéances</div>
        {aVenir.map((d) => (
          <div className={styles.eventItem} key={d.id}>
            <span className={styles.eventDate}>{d.echeance.split("·")[0].trim().slice(0, 9)}</span>
            <div>
              <div className={styles.eventNom}>{d.nom}</div>
              <div className={styles.eventMeta}>
                {d.montant} · {libelleStatut(d.statut)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FicheIdentite({ onRetour }: { onRetour: () => void }) {
  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Tableau de bord
      </button>
      <h1 className={styles.titreEcran}>Fiche identité Phénix</h1>
      <p>
        Ces informations servent à calculer votre score de compatibilité avec chaque financeur.
        Modifiez-les dès qu&apos;une situation change.
      </p>

      <div className={styles.card}>
        <div className={styles.cardTitle}>🏛️ Identité légale</div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Nom de l&apos;association</div>
          <div className={styles.ficheValue}>Phénix</div>
        </div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Statut juridique</div>
          <div className={styles.ficheValue}>Association loi 1901</div>
        </div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Année de création</div>
          <div className={styles.ficheValue}>2017</div>
        </div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Territoire d&apos;intervention</div>
          <div className={styles.ficheValue}>Pays d&apos;Aix · Bouches-du-Rhône (13) · Région Sud</div>
        </div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Affiliation fédérale</div>
          <div className={styles.ficheValue}>FFSA – Fédération Française du Sport Adapté</div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>👥 Équipe et bénévoles</div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Salariés</div>
          <div className={styles.ficheValue}>2 éducateurs sportifs spécialisés</div>
        </div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Bénévoles au bureau</div>
          <div className={styles.ficheValue}>3 (trésorière, présidente, secrétaire)</div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>🎯 Public accompagné</div>
        <div className={styles.ficheAssoField}>
          <div className={styles.ficheLabel}>Public cible</div>
          <div className={styles.ficheValue}>
            Personnes en situation de handicap mental ou atteintes de troubles psychiques · adultes
          </div>
        </div>
      </div>
    </div>
  );
}

function MesDocuments({ onRetour }: { onRetour: () => void }) {
  const documents = [
    { nom: "Statuts de l'association", meta: "Déposés en préfecture · jan. 2023", ok: true },
    { nom: "PV de la dernière assemblée générale", meta: "AG du 15 juin 2026", ok: true },
    { nom: "Bilan comptable 2025 signé", meta: "Signé par la trésorière · oct. 2026", ok: true },
    { nom: "Bilan d'activités 2025", meta: "⚠ À finaliser – requis FDVA", ok: false },
    { nom: "Budget prévisionnel 2027", meta: "⚠ À rédiger avant mars 2027", ok: false },
  ];

  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Tableau de bord
      </button>
      <h1 className={styles.titreEcran}>Documents tronc commun</h1>
      <p>Ces documents sont réutilisables dans la plupart des dossiers.</p>

      <div className={styles.card}>
        {documents.map((doc) => (
          <div className={styles.docthequeItem} key={doc.nom}>
            <div className={styles.docthequeInfo}>
              <div className={styles.docthequeNom}>{doc.nom}</div>
              <div className={styles.docthequeMeta}>{doc.meta}</div>
            </div>
            <span className={doc.ok ? styles.docOk : styles.docManque}>
              {doc.ok ? "✓ Validé" : "⚠ À finaliser"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
