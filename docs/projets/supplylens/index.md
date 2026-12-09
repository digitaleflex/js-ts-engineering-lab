# SupplyLens — Software Supply Chain Intelligence

**Niveau :** Foundation Engineering · **Statut :** Planned

## Vision
Analyser les dépendances logicielles, produire des SBOM, identifier les vulnérabilités et aider à déterminer quelles applications sont réellement exposées.

## Capacités envisagées
- Import de manifestes et lockfiles.
- Normalisation des composants.
- Graphe des dépendances transitives.
- Export CycloneDX et SPDX.
- Corrélation avec des bases de vulnérabilités.
- Alertes de versions et rapports d'impact.

## Architecture cible
API TypeScript, workers d'analyse, moteur de résolution, stockage relationnel et index de vulnérabilités. Les sources de vulnérabilités, licences et règles de matching devront être documentées avec leur date et leur provenance.

## Défi technique
Distinguer la présence d'une dépendance de l'exposition exploitable, en tenant compte des versions, chemins transitifs et contextes de déploiement.

## MVP proposé
Importer un lockfile Node.js, construire le graphe, générer un SBOM CycloneDX et signaler les CVE correspondantes avec leurs sources.

## Statut honnête
Projet au catalogue ; aucune capacité n'est présentée comme implémentée.
