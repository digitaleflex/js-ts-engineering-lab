# TracePilot — API Intelligence Platform

**Niveau :** Foundation Engineering · **Statut :** Planned

## Vision
Collecter et analyser des données d'observabilité afin d'aider les équipes à comprendre les erreurs, les latences et les dépendances de leurs API.

## Capacités envisagées
- Ingestion OpenTelemetry.
- Corrélation des traces.
- Percentiles p50/p95/p99.
- Détection de régressions.
- Cartographie des dépendances.
- Alertes et requêtes analytiques.

## Architecture cible
API d'ingestion, pipeline asynchrone, stockage analytique (ClickHouse à évaluer), métadonnées PostgreSQL, console d'exploration.

## Défi technique
Maîtriser cardinalité, rétention, coût d'ingestion, indexation et requêtage sous charge.

## MVP proposé
Recevoir des traces OTLP, les stocker, afficher latence et taux d'erreur par route, avec rétention configurable.

## Statut honnête
Projet au catalogue ; aucune capacité n'est présentée comme implémentée.
