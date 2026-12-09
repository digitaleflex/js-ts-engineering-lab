# SyncForge — Real-time Synchronization Engine

**Niveau :** Advanced Systems Engineering · **Statut :** Planned

## Vision
Synchroniser des données entre plusieurs clients, y compris en mode offline, avec une stratégie explicite de résolution des conflits.

## Capacités envisagées
- Journal d'opérations.
- Synchronisation incrémentale.
- Reconnexion et reprise.
- Gestion de conflits.
- Étude des CRDT.
- WebSockets et client IndexedDB.

## Architecture cible
Serveur de synchronisation, protocole versionné, journal durable, stockage PostgreSQL, SDK navigateur.

## Défi technique
Convergence malgré concurrence, messages dupliqués, réordonnancement et déconnexions.

## MVP proposé
Synchroniser un document JSON simple entre deux clients et démontrer la convergence après édition concurrente et reconnexion.

## Statut honnête
Projet au catalogue ; aucune capacité n'est présentée comme implémentée.
