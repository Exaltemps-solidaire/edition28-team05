# Déploiement

Phénix – Assistant Financements aide la trésorière de l'association Phénix à
repérer les financeurs éligibles, suivre ses échéances et centraliser ses
dossiers de demande de financement.

## Services

- `frontend/` : export statique Next.js servi par nginx, port 80 du conteneur
  (8080 côté serveur de déploiement). **Service exposé au public.**
- `api/` : serveur Node minimal, port 8081. Sert aujourd'hui uniquement
  `/health` et `/sante` ; les routes métier (`/api/v1/...`) seront ajoutées aux
  prochaines itérations.

Le front appelle l'API en chemin relatif (`/api/v1/...`), jamais par une URL
absolue.

## Services externes appelés

Aucun pour l'instant. Les prochaines itérations pourront appeler Postgres
(suivi des dossiers) ; aucun appel à un modèle d'IA n'est prévu dans le
scénario retenu.

## Connu comme fragile ou inachevé

- Le tableau de bord affiche des données d'exemple en dur dans le frontend,
  pas encore de vraies données ni de persistance.
- L'écran « Qui êtes-vous ? » ne mémorise pas le choix entre deux sessions
  (pas de stockage local ni de cookie).
- Les écrans Base de financeurs, Fiche financeur, Calendrier, Suivi des
  dossiers, Fiche dossier, Fiche identité et Mes documents ne sont pas encore
  construits.

## Contact

- Équipe : Équipe 05 (hackathon eXaltemps Solidaire, H4RDXA).
- Association : Phénix (voir `passation/contexte/association.md`, non commité).
