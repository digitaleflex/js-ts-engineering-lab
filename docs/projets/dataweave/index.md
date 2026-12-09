# DataWeave — Universal Data Pipeline

**Niveau :** Frontier Engineering · **Statut :** Planned

## Vision
Orchestrer l'ingestion, la validation, la transformation et la distribution de données hétérogènes.

## Capacités envisagées
- Connecteurs source/destination.
- Pipelines déclaratifs.
- Batch et streaming.
- Checkpoints.
- Reprise partielle.
- Dead-letter et observabilité.

## Architecture cible
Connecteurs, moteur pipeline, scheduler, workers, stockage intermédiaire et stockage objet compatible S3.

## Défi technique
Gérer les checkpoints, les duplications, la cohérence et les reprises partielles.

## MVP proposé
Importer un dataset CSV depuis un stockage objet, le valider, le transformer et exporter un résultat avec reprise sur erreur.

## Statut honnête
Projet au catalogue ; aucune capacité n'est présentée comme implémentée.
