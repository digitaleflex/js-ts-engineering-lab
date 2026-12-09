# FlowMind

> Intelligent Workflow Engine — un moteur d'orchestration de workflows durables.

<span class="status-pill status-active">Premier projet · Design / Foundation</span>

## Vision

FlowMind permet de définir, versionner, exécuter et superviser des processus composés d'étapes, de conditions, de délais et d'actions externes. L'objectif technique central est la durabilité de l'exécution : une panne ou un redémarrage ne doit pas faire perdre l'état du processus.

## Problème à résoudre

Les équipes assemblent des scripts et intégrations qui deviennent difficiles à surveiller, faire évoluer et reprendre lorsqu'une étape échoue. FlowMind apporte un moteur avec état explicite, historique, politiques de retry et contrôles de sécurité.

## Utilisateurs visés

- Développeurs intégrant plusieurs services.
- Équipes produit/ops automatisant des processus métier.
- Petites équipes techniques souhaitant un moteur hébergeable.

Ces segments sont des hypothèses de départ à valider par entretiens et tests utilisateurs.

## Capacités envisagées

- Déclenchement par API.
- Définitions de workflows sous forme de graphe.
- Nœuds d'action, conditions et transitions.
- Validation et publication de versions immuables.
- Exécution asynchrone durable.
- Workers et scheduler.
- Retries, timeouts, leases et heartbeats.
- Historique d'exécution.
- Annulation et compensation Saga.
- Connecteur HTTP sous contrôle SSRF.
- Console de conception et d'exploitation.

## Architecture initiale

```mermaid
flowchart TB
  Designer[Workflow Designer] --> API[Fastify API]
  SDK[SDK / API Clients] --> API
  API --> Identity[Identity & Authorization]
  API --> Definitions[Definition Service]
  Definitions --> Validator[Graph Validator]
  Definitions --> DB[(PostgreSQL)]
  API --> Execution[Execution Service]
  Execution --> DB
  Execution --> Scheduler[Scheduler]
  Scheduler --> Jobs[Durable Jobs]
  Jobs --> Workers[Worker Pool]
  Workers --> Connectors[Connector Runtime]
  Connectors --> External[External Services]
  Workers --> DB
  API --> Telemetry[OpenTelemetry]
  Workers --> Telemetry
```

### Déploiement MVP

Un monolithe modulaire partagé par trois processus déployables : API, worker et scheduler. PostgreSQL est la source de vérité. La réservation de jobs se fait initialement dans PostgreSQL avec transactions, leases et `SKIP LOCKED`. Redis est différé jusqu'à ce qu'un besoin mesuré le justifie.

## Stack

- TypeScript strict et Node.js LTS.
- Fastify pour l'API.
- PostgreSQL pour états, versions, jobs et historique.
- Zod ou équivalent pour validation runtime.
- Vitest et Testcontainers.
- React uniquement pour la console visuelle.
- OpenTelemetry pour traces et métriques.

## Modèle métier à préciser

Entités : Organization, Member, Project, Workflow, WorkflowVersion, WorkflowNode, WorkflowEdge, WorkflowExecution, NodeExecution, ExecutionJob, ExecutionEvent, IdempotencyKey, AuditLog.

Les versions publiées sont immuables. Chaque exécution référence exactement une version de définition.

## API initiale

```http
POST   /v1/workflows
GET    /v1/workflows
GET    /v1/workflows/{workflowId}
PUT    /v1/workflows/{workflowId}/draft
POST   /v1/workflows/{workflowId}/validate
POST   /v1/workflows/{workflowId}/publish
POST   /v1/workflows/{workflowId}/executions
GET    /v1/executions/{executionId}
GET    /v1/executions/{executionId}/events
POST   /v1/executions/{executionId}/cancel
POST   /v1/executions/{executionId}/retry
```

## Invariants de fiabilité

1. Un état d'exécution est écrit durablement avant d'être annoncé comme acquis.
2. La réservation d'un job est atomique et possède un lease avec expiration.
3. Un worker ne peut finaliser un job qu'avec le jeton de réservation valide (fencing).
4. Une livraison vers un service externe peut être répétée ; l'exactly-once réseau n'est pas promis.
5. Les tâches externes utilisent une clé d'idempotence lorsque le destinataire le permet.
6. Les transitions d'état invalides sont refusées.
7. Une modification de workflow publié crée une nouvelle version.
8. Une compensation est une nouvelle action métier, pas un rollback distribué automatique.

## Sécurité

- Isolation des organisations sur toutes les requêtes et jobs.
- RBAC et permissions au niveau des ressources.
- Secrets chiffrés et jamais inclus dans les journaux.
- Protection SSRF stricte pour le connecteur HTTP : blocage loopback, réseaux privés/link-local, métadonnées cloud, résolution DNS contrôlée et vérification des redirections.
- Egress réseau limité en défense en profondeur.
- Rate limiting et limites de ressources par organisation.
- Audit des actions sensibles.

## MVP

**Inclus :** organisation/projet, CRUD workflow, validate/publish, trigger API, nœuds trigger/action/condition, worker PostgreSQL, retries, historique, annulation, connecteur HTTP sécurisé, métriques et documentation.

**Différé :** marketplace, exécution de code utilisateur, scripts arbitraires, multi-région, clustering avancé, marketplace de connecteurs et IA générative.

## Critères d'acceptation MVP

- Publier un workflow versionné.
- Déclencher une exécution par API.
- Respecter l'ordre topologique des nœuds.
- Évaluer une condition et sélectionner la bonne branche.
- Reprendre une erreur temporaire selon une politique de retry.
- Redémarrer API/worker/scheduler sans perdre les exécutions persistées.
- Détecter et récupérer les jobs expirés.
- Empêcher la lecture/écriture entre organisations.
- Bloquer les destinations réseau interdites du connecteur HTTP.
- Avoir des tests reproductibles sur PostgreSQL.

## Plan de réalisation

1. Foundation : workspace, configuration, DB, CI, conventions.
2. Domain : modèles, invariants, transitions, tests unitaires.
3. Definitions : graphe, validation, publication immuable.
4. Execution : création d'exécutions, ordonnanceur, jobs et workers.
5. Reliability : leases, retries, idempotence, panne et reprise.
6. Connectors : HTTP sécurisé, secrets, timeouts.
7. Console : designer, historique, détails d'exécution.
8. Release : audit, tests de charge, runbooks, sauvegardes et démo.

## Risques techniques

- Double exécution de jobs après expiration de lease.
- Effets externes répétés malgré une seule transition interne.
- Course entre annulation et finalisation.
- Fuites cross-tenant.
- SSRF et abus du connecteur HTTP.
- Définition modifiée pendant une exécution.
- Boucles, graphes invalides et explosion de fan-out.

Chaque risque doit posséder un test de régression.

## Décisions à formaliser en ADR

- ADR-001 : modular monolith et processus séparés.
- ADR-002 : PostgreSQL comme source de vérité.
- ADR-003 : format de définition des workflows.
- ADR-004 : exécution durable et leases PostgreSQL.
- ADR-005 : semantics at-least-once et idempotence.
- ADR-006 : stratégie d'isolation multi-tenant.
- ADR-007 : sécurité SSRF et modèle de connecteurs.

## Statut honnête

À ce stade, cette page documente la vision et le design initial. Elle ne prouve pas que le moteur, les migrations, les workers ou les connecteurs sont implémentés. Le prochain jalon est la fondation technique testable.
