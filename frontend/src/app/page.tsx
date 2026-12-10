"use client";

import { useState } from "react";
import styles from "./page.module.css";
import {
  AVERTISSEMENT_SOURCE,
  FINANCEURS,
  libelleNiveau,
  niveauScore,
  trouverFinanceur,
  type Financeur,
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

type Ecran = { nom: "dashboard" } | { nom: "financeurs" } | { nom: "fiche"; id: string };

export default function Home() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [ecran, setEcran] = useState<Ecran>({ nom: "dashboard" });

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
        <TableauDeBord persona={persona} onVoirFinanceurs={() => setEcran({ nom: "financeurs" })} />
      ) : ecran.nom === "financeurs" ? (
        <BaseDeFinanceurs
          onRetour={() => setEcran({ nom: "dashboard" })}
          onChoisir={(id) => setEcran({ nom: "fiche", id })}
        />
      ) : (
        <FicheFinanceur id={ecran.id} onRetour={() => setEcran({ nom: "financeurs" })} />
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
  onVoirFinanceurs,
}: {
  persona: Persona;
  onVoirFinanceurs: () => void;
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

      <button className={styles.lienFinanceurs} onClick={onVoirFinanceurs}>
        Voir la base de financeurs →
      </button>
    </div>
  );
}

function BaseDeFinanceurs({
  onRetour,
  onChoisir,
}: {
  onRetour: () => void;
  onChoisir: (id: string) => void;
}) {
  return (
    <div className={styles.content}>
      <button className={styles.retour} onClick={onRetour}>
        ← Tableau de bord
      </button>
      <h1 className={styles.titreEcran}>Base de financeurs</h1>
      <div className={styles.alertPill}>⚠️ {AVERTISSEMENT_SOURCE}</div>

      {FINANCEURS.map((f) => {
        const niveau = niveauScore(f.score);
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
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FicheFinanceur({ id, onRetour }: { id: string; onRetour: () => void }) {
  const financeur = trouverFinanceur(id);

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
        <div className={styles.cardTitle}>📋 Documents habituellement requis</div>
        {f.documents.map((d) => (
          <div className={styles.docRow} key={d.nom}>
            <span className={styles.docNom}>{d.nom}</span>
            <span className={d.disponible ? styles.docOk : styles.docManque}>
              {d.disponible ? "✓ Disponible" : "⚠ À finaliser"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
