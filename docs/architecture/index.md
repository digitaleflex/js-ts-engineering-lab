# Architecture de référence du Lab

Cette architecture est un cadre de réflexion, pas un patron obligatoire à appliquer uniformément aux dix produits.

```mermaid
flowchart TB
  Client[Clients / SDK / Dashboard] --> API[API Layer]
  API --> Auth[Identity & Authorization]
  API --> App[Application Services]
  App --> Domain[Domain Model]
  App --> Ports[Ports / Interfaces]
  Ports --> DB[(PostgreSQL)]
  Ports --> Cache[(Cache / Coordination)]
  App --> Outbox[Outbox / Durable Jobs]
  Outbox --> Workers[Workers]
  Workers --> External[External Systems]
  API --> Telemetry[OpenTelemetry]
  Workers --> Telemetry
  Telemetry --> Obs[Metrics / Logs / Traces]
```

## Principes

- Monolithe modulaire par défaut ; séparer les processus lorsque le besoin opérationnel est réel.
- PostgreSQL pour les données transactionnelles et les invariants métier.
- Redis uniquement pour cache, coordination ou rate limiting lorsque justifié.
- Workers durables pour les traitements asynchrones.
- Contrats HTTP versionnés et schémas d'événements documentés.
- Observabilité intégrée au cycle de développement.
- Isolation multi-tenant testée à tous les points d'accès.

## Stack de référence

TypeScript strict, Node.js LTS, Fastify pour API performantes, NestJS lorsque les frontières métier justifient son cadre, PostgreSQL, Vitest, Testcontainers, Docker, GitHub Actions et OpenTelemetry.

Ne pas introduire Kafka, Kubernetes, microservices ou multi-région dans un MVP sans contrainte démontrée.
