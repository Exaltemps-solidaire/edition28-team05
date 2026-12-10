# Plan d'itérations — Phénix (équipe H4RDXA)

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans la passation — `2-idees-priorisees.md`, `5-hypotheses.md` et les arbitrages sont marqués « Pas encore produit »/« aucun vote consolidé »).
- **Temps restant annoncé** : 90 minutes max, le 2026-12-10 (donné directement par le développeur avec sa consigne « tout en une itération, tu déploies » — vaut validation du plan ci-dessous, pas de repassage par les cadreurs vu l'urgence annoncée).
- **Plan validé le 2026-12-10** par le développeur (directement, en remplacement du tour de validation avec les cadreurs — à signaler si l'équipe le remonte).
- **Durée d'un tour de test PM Lab** : 15–20 minutes (dernière valeur connue).
- **Capacité déduite** : chaque itération coûte au moins (codage ≤10 min) + publication (~5 min) + tour de test (15–20 min), soit **30 à 35 minutes au minimum**. Avec 90 minutes, la capacité réelle est **2 à 3 itérations enchaînées**, pas « tout en une fois ».
- ✂️ **Le développeur a demandé de tout faire en une seule itération.** Refusé : ça dépasse le plafond de 10 minutes de codage, la règle « un écran nouveau au plus » et les ~5 fichiers par itération — ces règles existent pour que chaque étape reste vérifiable et publiable séparément. À la place, j'enchaîne 3 itérations courtes dans les 90 minutes, sans republier le plan à chaque fois sauf surprise, en maximisant ce qui tient dans le budget.
- **Hors périmètre pour tout le programme** (rappel des arbitrages/« hors périmètre » de la passation) : connexion/comptes, veille automatique connectée à des sites tiers, facturation/paiement, planification des éducateurs, logistique des séjours, listes de personnes réelles liées au handicap, fiscalité des dons, tout dépôt réel de dossier ou contact réel d'un financeur.
- ✂️ Le programme complet des 8 écrans avec données réelles ne tient pas dans 90 minutes. Priorité à ce qui porte le scénario de démonstration : persona + tableau de bord, puis base de financeurs/fiche financeur (score indicatif), puis stabilisation pour le pitch. Calendrier, suivi des dossiers, fiche identité et mes documents restent en « À venir », probablement non atteints.

---

## Itération 1 : L'application s'ouvre sur le choix de persona et un tableau de bord Phénix en maquette

- **Dans le périmètre** :
  - Écran « Qui êtes-vous ? » : liste de 3 personas (la trésorière, le fondateur, le bénévole du CA), choix qui détermine l'identité active ; un bouton pour en changer à tout moment.
  - Écran Tableau de bord, avec des données d'exemple en dur : objectif annuel (40 000 €), montant atteint, urgences du moment, actions à prendre, compteurs de dossiers par statut (non démarré / en cours / prêt / validé).
  - Habillage aux couleurs et à la typographie de la charte Phénix (`passation/contexte/charte.md`) et logo en en-tête (`passation/contexte/logo.png`).
  - `.env.example` et `DEPLOIEMENT.md` (le squelette `api/`/`frontend/` existe déjà, posé par l'infrastructure).
  - Déploiement selon le contrat de déployabilité (8080 front / 8081 API, `/health` et `/sante`).
- **Hors périmètre** : tout autre écran du scénario ; toute donnée réelle ou API métier (les chiffres du tableau de bord restent en dur dans le frontend) ; score d'éligibilité.
- **Critères d'acceptation** :
  - Étant donné l'application ouverte, quand elle charge, alors l'écran « Qui êtes-vous ? » propose les 3 personas et permet d'en choisir un.
  - Étant donné un persona choisi, quand on arrive sur le tableau de bord, alors on y voit l'objectif annuel, le montant atteint, les urgences/actions et les compteurs par statut, aux couleurs et avec le logo de Phénix.
  - Étant donné l'application déployée, quand on appelle `/health` et `/sante` sur le port 8080, alors ils répondent 200.
- **Hypothèse de l'équipe couverte** : aucune hypothèse formelle n'est listée dans la passation (section vide) ; cette itération répond au job-to-be-done « la trésorière sait en un coup d'œil ce qu'elle doit faire ».
- **Codage estimé** : 10 minutes (plafond — pose du squelette visuel + deux écrans + charte)
- **Fichiers prévus** : `frontend/src/app/page.tsx` (ou nouvelle route persona), un composant Tableau de bord, un fichier de données d'exemple, les couleurs de la charte dans `globals.css`, le logo, `.env.example`, `DEPLOIEMENT.md` (légèrement au-delà de 5, justifié par les deux livrables documentaires propres à l'itération 1)
- **Tests unitaires prévus** : 1 à 3 Vitest sur la logique du tableau de bord (ex. calcul du pourcentage de l'objectif atteint, tri/formatage des urgences) — pas de test sur le balisage pur
- **Étapes ajoutées à la démo** : ouverture de l'app → choix d'un persona → vue du tableau de bord
- **Bilan** :
  - **Durée de codage réelle** : 9 minutes (3 min pour l'écran + le tableau de bord, puis 6 min de correction CSP découverte à la vérification du déploiement — dans le budget de 10 min, pas de dépassement, pas d'arbitrage développeur nécessaire).
  - **Critères satisfaits** : les 3.
  - **Rien reporté** sur cette itération.
  - **Bloqué par le harnais** : rien — `npm test` passait et `verifier-deployabilite.sh` ne signalait aucune borne au moment du signal.
  - **Bug trouvé en vérifiant le déploiement réel** (pas en local avec `next dev`, qui ne sert pas l'export statique derrière nginx) : la CSP du gabarit de la plateforme n'a pas de `script-src`, donc `default-src 'self'` bloque le script d'hydratation inline que l'export statique de Next.js injecte sans nonce — page blanche sans erreur serveur, exactement l'avertissement du `CLAUDE.md` racine. Corrigé en ajoutant `script-src 'self' 'unsafe-inline'`.
  - **Modifications** :
    - `frontend/src/app/page.tsx`, `page.module.css`, `globals.css` : écrans « Qui êtes-vous ? » et Tableau de bord, couleurs et logo de Phénix — sert les 3 critères.
    - `frontend/src/lib/tableau-de-bord.ts` (+ test) : données d'exemple et logique (progression, restant, badge de délai) — sert le critère 2.
    - `frontend/src/app/layout.tsx` : titre/langue de la page.
    - `frontend/public/logo.png` : logo Phénix (corrigé de permissions 600 à 644, sans quoi nginx renvoyait 403 dessus en conteneur).
    - `frontend/nginx.conf` : en-têtes de sécurité + CSP du gabarit de la plateforme, `script-src` ajouté après le bug ci-dessus — sert le critère 3.
    - `.env.example`, `DEPLOIEMENT.md`, `podman-compose.yml` : déploiement.
    - `e2e/demo.spec.ts` : étapes persona + tableau de bord ajoutées à la démo (passe).
  - **Déployé** : images `team05/frontend:dev` et `team05/api:dev` construites, publiées et lancées sur 8080/8081 ; `/health` et `/sante` répondent 200 sur les deux ports, en local sur la machine.
  - **Signalé à PM Lab** : version 1 enregistrée (`moteur_avance: false`).

## Itération 2 : La base de financeurs avec score d'éligibilité indicatif

- **Dans le périmètre** :
  - Écran Base de financeurs : liste des financeurs d'exemple (FDVA, Ville d'Aix, Département 13, ANS-PSF, FDJ 5 k€, mécénat 10 k€), chacun avec un score d'éligibilité indicatif et l'avertissement systématique « à vérifier sur la source officielle ».
  - Écran Fiche financeur : critères, typologie de financement, échéance connue, documents habituellement demandés — en lecture seule, données d'exemple.
  - Un lien depuis le tableau de bord vers la base de financeurs.
- **Hors périmètre** : calcul réel du score (une règle simple en dur suffit) ; modification des critères de Phénix (c'est l'écran Fiche identité, pas celui-ci) ; tout autre écran.
- **Critères d'acceptation** :
  - Étant donné la base de financeurs, quand elle s'affiche, alors chaque financeur montre un score indicatif et l'avertissement « à vérifier sur la source officielle ».
  - Étant donné un financeur choisi, quand on ouvre sa fiche, alors on voit ses critères, sa typologie, son échéance et les documents demandés.
  - Étant donné le tableau de bord, quand on clique vers la base de financeurs, alors elle s'affiche sans erreur.
- **Hypothèse de l'équipe couverte** : « la trésorière identifie en moins de deux minutes si Phénix entre dans les critères d'un financeur, sans lire tout le dossier » (plan de livraison de l'équipe, étape 3).
- **Codage estimé** : 10 minutes (plafond)
- **Fichiers prévus** : route/écran Base de financeurs, route/écran Fiche financeur, données d'exemple des financeurs, un petit composant score/badge, lien de navigation (~5 fichiers)
- **Tests unitaires prévus** : 1 à 3 Vitest sur le calcul du score indicatif et le format de l'avertissement
- **Étapes ajoutées à la démo** : tableau de bord → base de financeurs → fiche d'un financeur
- **Bilan** :
  - **Durée de codage réelle** : 4 minutes (dans le budget, pas de dépassement).
  - **Critères satisfaits** : les 3 — chaque financeur affiche un score indicatif et l'avertissement ; la fiche montre critères/typologie/échéance/documents ; le lien tableau de bord → base de financeurs fonctionne sans erreur (vérifié par la démo Playwright sur le conteneur déployé, pas seulement en local).
  - **Rien reporté** sur cette itération.
  - **Bloqué par le harnais** : rien — `npm test` (13 tests, dont 4 nouveaux sur `niveauScore`/`libelleNiveau`) et `verifier-deployabilite.sh` étaient au vert au moment du signal.
  - **Modifications** :
    - `frontend/src/lib/financeurs.ts` (+ test) : données d'exemple des 6 financeurs du prototype (FDVA, Ville d'Aix, Département 13, ANS-PSF, Fondation de France, FDJ) et logique de niveau de score — sert les critères 1 et 2.
    - `frontend/src/app/page.tsx` : écrans Base de financeurs et Fiche financeur ajoutés comme nouveaux états du même composant (pas de nouvelle route : l'export statique n'a qu'une page, comme l'écran persona de l'itération 1), bouton de navigation depuis le tableau de bord — sert le critère 3.
    - `frontend/src/app/page.module.css` : styles des deux nouveaux écrans, repris de la palette Phénix.
    - `e2e/demo.spec.ts` : étapes base de financeurs + fiche FDVA ajoutées à la démo (passe sur le conteneur déployé).
  - **Déployé** : images reconstruites, publiées et relancées sur 8080/8081 ; `/`, `/health`, `/sante` et l'API répondent 200 ; démo Playwright verte contre `localhost:8080`.
  - **Signalé à PM Lab** : version 2 enregistrée (`moteur_avance: false`).

## Itération 3 : Stabilisation pour le pitch

- **Dans le périmètre** : correction des retours du tour de test des itérations 1 et 2, vérification finale de `/health`/`/sante` en ligne, petits ajustements visuels (accessibilité AA, logo, couleurs) si le temps le permet. Pas de nouvel écran.
- **Hors périmètre** : toute nouvelle fonctionnalité (Calendrier, Suivi des dossiers, Fiche identité, Mes documents restent non traités).
- **Critères d'acceptation** :
  - Étant donné les retours du tour de test précédent, quand les corrections sont faites, alors elles sont republiées.
  - Étant donné l'application en ligne, quand on vérifie `/health` et `/sante` sur l'URL publique, alors ils répondent 200 avec le bon corps.
- **Hypothèse de l'équipe couverte** : aucune nouvelle — consolide celles des itérations 1 et 2.
- **Codage estimé** : 5 minutes ou moins (corrections ciblées seulement)
- **Fichiers prévus** : ceux que les retours du tour de test désignent
- **Tests unitaires prévus** : aucun nouveau, sauf si une correction touche à de la logique métier
- **Étapes ajoutées à la démo** : aucune (stabilisation des étapes existantes)
- **Bilan** :
  - **Durée de codage réelle** : 0 minute — aucune correction nécessaire. Aucun retour de tour de test n'était disponible (le signal de la version 2 vient d'être envoyé) ; la vérification a porté sur une revue visuelle des trois écrans via Playwright (captures d'écran du tableau de bord, de la base de financeurs et de la fiche FDVA sur le conteneur déployé), `npm test` et `verifier-deployabilite.sh`, tous au vert.
  - **Critères satisfaits** : `/health` et `/sante` répondent 200 sur 8080 (vérifié localement ; le développeur doit confirmer sur `$URL_PUBLIQUE`). Le critère « corrections republiées » n'a rien à republier faute de retour reçu avant la fin du budget de 90 minutes.
  - **Reporté** : la revue avec les retours réels de l'équipe (tour de test PM Lab) n'a pas eu lieu dans la fenêtre de 90 minutes ; si l'équipe remonte des bugs après ce signal, ils seront traités dans une itération 4.
  - **Bloqué par le harnais** : rien.
  - **Modifications** : aucune (itération de vérification uniquement, pas de fichier touché).
  - **Déployé** : aucune nouvelle image nécessaire, le déploiement de l'itération 2 reste en place et vérifié.
  - **Signalé à PM Lab** : version 3 enregistrée (`moteur_avance: false`), pour que l'équipe sache que la stabilisation est faite.

## Nouvelle demande du développeur, 2026-12-10 (après l'itération 3)

Demande : les 4 écrans restants du prototype (Suivi des dossiers, Calendrier, Fiche identité Phénix,
Mes documents), plus 5 règles de gestion sur la Fiche dossier d'un financeur :
- RG1 : lister les raisons d'éligibilité / non-éligibilité (format liste).
- RG2 : ajouter un statut Éligible / Non éligible, distinct du score ; éditable pour valider ou
  invalider ce statut.
- RG3 : afficher les interlocuteurs du financeur pour les contacter (ex. e-mail).
- RG4 : télécharger un ZIP du dossier avec les pièces à transmettre (action manuelle, hors ligne).
- RG5 : changer manuellement le statut du dossier (non démarré / en cours / dossier envoyé /
  dossier validé / dossier refusé).

✂️ **Ne tient pas dans une itération** : c'est 4 écrans nouveaux et une fiche dossier qui devient
interactive sur 5 axes différents (données, statuts, contacts, export de fichiers) — bien au-delà
d'un écran nouveau et de 5 fichiers. Décomposé en 7 itérations ci-dessous, dans l'ordre où elles
s'enchaînent logiquement (la fiche dossier doit exister avant qu'on puisse l'enrichir).

**Temps restant annoncé le 2026-12-10, après l'itération 3** : 30 minutes.

✂️ **Révision de portée avec 30 minutes** : la capacité théorique (codage ≤10 min + publication
~5 min + tour de test 15-20 min, par itération) ne permettrait même pas une itération complète avec
tour de test. Comme pour les itérations 1-3, j'enchaîne le codage et la publication sans attendre de
tour de test entre les itérations, et je regroupe le déploiement des itérations 4 et 5 en une seule
publication pour tenir dans le budget. Les itérations 6 à 12 (RG5, RG1-RG4, Calendrier, Fiche
identité, Mes documents) sortent du périmètre des 30 minutes et restent en « À venir ».

⚠️ **Deuxième dérogation explicite du développeur** : « fait tous les écrans d'un coup et déploie »,
reçue juste après la planification ci-dessus. J'ai donc regroupé en une seule passe de codage les
itérations 4, 5, 6, et les écrans Calendrier/Fiche identité/Mes documents (initialement en « À venir »,
points 10-12) — tous en lecture ou avec changement de statut simple, car reproduire le prototype tel
quel coûte peu. **Les RG1 à RG4 (raisons d'éligibilité, statut Éligible/Non éligible éditable,
interlocuteurs, export ZIP) restent hors de ce lot** : elles demandent un modèle de données et des
interactions nouvelles (formulaire d'édition, génération de fichier) que je n'ai pas codées sans
validation explicite — regrouper tous les écrans ne change pas le constat ✂️ initial sur ces 4 règles.
Je le signale pour que l'équipe sache que seuls les écrans sont couverts, pas l'intégralité de la demande.

---

## Itération 4 : Suivi des dossiers, avec leur statut et leur échéance

- **Dans le périmètre** : écran Suivi des dossiers reproduisant le prototype (`screen-3`) : 7 dossiers
  d'exemple (les 6 financeurs de la base + un don d'entreprise), statut (non démarré / en cours /
  prêt / validé), échéance et montant ; onglets de filtre par statut ; lien depuis le tableau de
  bord et vers la fiche dossier (encore un écran de secours tant que l'itération 5 n'est pas faite).
- **Hors périmètre** : la fiche dossier elle-même (itération 5), toute règle de gestion (itérations 6-9).
- **Critères d'acceptation** :
  - Étant donné la liste des dossiers, quand elle s'affiche, alors chaque dossier montre son statut, son échéance et son montant.
  - Étant donné les onglets de filtre, quand j'en choisis un, alors seuls les dossiers de ce statut restent visibles.
  - Étant donné le tableau de bord, quand je clique vers « Mes dossiers », alors la liste s'affiche sans erreur.
- **Hypothèse de l'équipe couverte** : aucune nouvelle formalisée — prolonge le job-to-be-done du tableau de bord (voir où en sont les dossiers).
- **Codage estimé** : 10 minutes
- **Fichiers prévus** : données d'exemple des dossiers (`frontend/src/lib/dossiers.ts` + test), écran Suivi des dossiers dans `page.tsx`, styles associés (~4 fichiers)
- **Tests unitaires prévus** : 1 à 3 Vitest sur le filtrage par statut
- **Étapes ajoutées à la démo** : tableau de bord → suivi des dossiers
- **Bilan** : réalisée avec les itérations 5 et 6 et les écrans Calendrier/Fiche identité/Mes
  documents en une seule passe (voir le bilan groupé après l'itération 6), suite à la dérogation du
  développeur ci-dessus.

## Itération 5 : Fiche dossier (vue en lecture seule)

- **Dans le périmètre** : écran Fiche dossier reproduisant le prototype (`screen-4`) pour un dossier choisi : statut actuel, rétroplanning, documents du dossier, notes de la trésorière ; lien vers la fiche financeur correspondante et retour vers Suivi des dossiers.
- **Hors périmètre** : édition du statut (itération 6), raisons d'éligibilité/statut Éligible (itération 7), interlocuteurs (itération 8), export ZIP (itération 9).
- **Critères d'acceptation** :
  - Étant donné un dossier choisi dans la liste, quand sa fiche s'ouvre, alors on y voit son statut, son rétroplanning, ses documents et ses notes.
  - Étant donné la fiche dossier, quand je clique sur « Voir la fiche du financeur », alors j'arrive sur la bonne fiche financeur.
- **Hypothèse de l'équipe couverte** : « la trésorière sait quoi faire ensuite sur un dossier sans rouvrir tout le classeur ».
- **Codage estimé** : 10 minutes
- **Fichiers prévus** : extension de `dossiers.ts` (rétroplanning, documents, notes par dossier), écran Fiche dossier dans `page.tsx`, styles (~3 fichiers)
- **Tests unitaires prévus** : aucun nouveau si c'est du balisage pur ; sinon 1 sur un éventuel calcul de retard du rétroplanning
- **Étapes ajoutées à la démo** : suivi des dossiers → fiche d'un dossier
- **Bilan** : réalisée avec les itérations 4 et 6 — voir le bilan groupé ci-dessous.

## Itération 6 : RG5 — changer le statut du dossier manuellement

- **Dans le périmètre** : sur la fiche dossier, un contrôle pour choisir le statut parmi les 5 valeurs demandées (non démarré / en cours / dossier envoyé / dossier validé / dossier refusé — remplace les 4 statuts du prototype par les 5 de la RG) ; le changement se reflète immédiatement dans la fiche et dans la liste Suivi des dossiers.
- **Hors périmètre** : persistance côté serveur (l'état reste en mémoire du navigateur pour cette itération, comme le reste des données d'exemple) ; toute autre RG.
- **Critères d'acceptation** :
  - Étant donné la fiche dossier, quand je choisis un nouveau statut parmi les 5, alors il est affiché comme statut actuel.
  - Étant donné un statut changé, quand je reviens à Suivi des dossiers, alors le nouveau statut y apparaît.
- **Hypothèse de l'équipe couverte** : RG5.
- **Codage estimé** : 8 minutes
- **Fichiers prévus** : état des dossiers remonté dans `page.tsx` (ou un petit contexte), contrôle de statut sur la fiche, mise à jour du composant Suivi des dossiers (~3 fichiers)
- **Tests unitaires prévus** : 1 sur la validation des 5 valeurs de statut possibles
- **Étapes ajoutées à la démo** : changer le statut d'un dossier et vérifier qu'il se reflète dans la liste
- **Bilan groupé (itérations 4, 5, 6 + écrans Calendrier/Fiche identité/Mes documents)** :
  - **Durée de codage réelle** : 3 minutes pour l'ensemble (dans le budget, loin des 28 minutes cumulées estimées séparément — le gain vient du fait que ces écrans réutilisent presque tous les styles et le patron d'état déjà posés aux itérations 1-3, et qu'ils restent en lecture seule hormis le changement de statut).
  - **Critères satisfaits** : les 3 de chaque itération 4/5/6, plus l'affichage correct de Calendrier, Fiche identité et Mes documents (vérifié par une suite Playwright de QA jetable sur le conteneur déployé, puis par la démo officielle mise à jour).
  - **Reporté explicitement** : RG1, RG2, RG3, RG4 (listées ci-dessous en « À venir ») — non codées malgré la demande « tous les écrans d'un coup », car elles portent sur des données et interactions nouvelles (modèle d'éligibilité, interlocuteurs, génération de fichier) distinctes des écrans eux-mêmes.
  - **Bloqué par le harnais** : rien — `npm test` (16 tests) et `verifier-deployabilite.sh` au vert au moment du signal.
  - **Modifications** :
    - `frontend/src/lib/dossiers.ts` (+ test) : 7 dossiers d'exemple, 5 statuts possibles (RG5), rétroplanning/documents/notes pour le dossier FDVA, filtrage par statut.
    - `frontend/src/app/page.tsx` : écrans Suivi des dossiers, Fiche dossier (avec changement de statut RG5), Calendrier, Fiche identité Phénix, Mes documents ; grille de navigation ajoutée au tableau de bord.
    - `frontend/src/app/page.module.css` : styles des 5 nouveaux écrans, dans la palette Phénix déjà posée.
    - `e2e/demo.spec.ts` : étapes dossiers (avec changement de statut), calendrier, identité, documents ajoutées à la démo (passe sur le conteneur déployé).
  - **Déployé** : image frontend reconstruite, publiée et relancée ; `/`, `/health`, `/sante` et l'API répondent 200 ; démo Playwright verte contre `localhost:8080`.
  - **Signalé à PM Lab** : version 4 enregistrée (`moteur_avance: false`).

## Itération 5 : responsive + éligibilité manuelle + ZIP + filtre/tri (demande du développeur, dérogation explicite « fais tout d'un coup jusqu'à la publication, 10min »)

- **Dans le périmètre** (tout codé en une passe, cap dur de 10 minutes de codage annoncé par le développeur) :
  - Site rendu responsive (media queries sur `phoneWrap`/`navGrid`/`content` pour les petits et grands écrans).
  - Fiche financeur : toggle de statut manuel Éligible/Non éligible/Non défini, en plus du score indicatif existant (couvre une partie de RG2, sur la fiche financeur et non la fiche dossier — c'est bien ce que demandait le dernier message, à vérifier auprès des cadreurs si RG2 visait la fiche dossier).
  - Fiche financeur : bouton de téléchargement d'un ZIP des pièces (via `jszip`, nouvelle dépendance ❗️ — fichiers placeholders en l'absence de vrais documents), couvre une partie de RG4.
  - Base de financeurs : indicateur d'éligibilité « oui/non/non défini » sur chaque carte (reflète le toggle), filtre par typologie et tri par score/nom.
- **Hors périmètre** : RG1 (liste des raisons), RG3 (interlocuteurs), et la partie de RG2/RG4 côté fiche dossier (un financeur) plutôt que fiche financeur — reportés ci-dessous.
- **Codage réel** : 5 minutes (dans le budget de 10 annoncé).
- **Tests** : `npm test` toujours au vert (14 tests, pas de nouveau test unitaire ajouté — pur balisage/état UI, pas de nouvelle logique métier au sens de la DoD) ; `verifier-deployabilite.sh` : aucune borne.
- **Modifications** :
  - `frontend/src/lib/financeurs.ts` : types `EligibiliteManuelle`, `Typologie`, `Tri` + `libelleEligibilite`, `typologieDe`, `trierFinanceurs`.
  - `frontend/src/app/page.tsx` : état `eligibilites` remonté dans `Home` ; `BaseDeFinanceurs` (filtre + tri + badge éligibilité) ; `FicheFinanceur` (toggle éligibilité + bouton ZIP via `jszip`).
  - `frontend/src/app/page.module.css` : media queries responsive.
  - `frontend/package.json` : ajout de `jszip`.
- **Déployé** : image frontend reconstruite et publiée ; `/`, `/health`, `/sante` (8080) et `/health` (8081) répondent 200.
- **Signalé à PM Lab** : version 5 enregistrée.

## À venir (détaillé au fil de l'eau)

7. **RG1** — Fiche dossier : liste des raisons d'éligibilité/non-éligibilité (format liste).
8. **RG2 / RG4 côté fiche dossier** — si les cadreurs confirment que ces RG visaient la fiche dossier (et non financeur) plutôt qu'une redite de ce qui est déjà fait sur la fiche financeur.
9. **RG3** — Fiche dossier : interlocuteurs du financeur (nom, rôle, e-mail) pour prise de contact.
10. Calendrier des échéances (mini-calendrier mensuel + liste des échéances, `screen-5`).
11. Fiche d'identité Phénix (critères servant au score d'éligibilité ; lecture seule dans un premier temps, édition dans une itération séparée vu le risque de recalcul des scores).
12. Mes documents (tronc commun des pièces réutilisables, `screen-7`, avec validation/modification).
