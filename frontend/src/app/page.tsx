"use client";

import { useState } from "react";
import styles from "./page.module.css";
import {
  badgeDelai,
  calculerProgression,
  calculerRestant,
  DONNEES_EXEMPLE,
  formaterMontant,
  PERSONAS,
  type Persona,
} from "../lib/tableau-de-bord";

export default function Home() {
  const [persona, setPersona] = useState<Persona | null>(null);

  return (
    <div className={styles.phoneWrap}>
      <header className={styles.appHeader}>
        <img src="/logo.png" alt="Phénix" />
        <span className={styles.headerTitle}>Financements</span>
        {persona && (
          <button className={styles.changerRole} onClick={() => setPersona(null)}>
            Changer de rôle
          </button>
        )}
      </header>

      {persona ? (
        <TableauDeBord persona={persona} />
      ) : (
        <QuiEtesVous onChoisir={setPersona} />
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

function TableauDeBord({ persona }: { persona: Persona }) {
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
    </div>
  );
}
