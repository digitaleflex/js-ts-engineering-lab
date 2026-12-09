# LedgerCore — Financial Ledger Engine

**Niveau :** Advanced Systems Engineering · **Statut :** Planned

## Vision
Construire un moteur de comptabilité transactionnelle en partie double, adapté à des applications de marketplace et de paiement.

## Capacités envisagées
- Comptes et journaux.
- Débits/crédits équilibrés.
- Idempotence.
- Écritures compensatoires.
- Rapprochement.
- Détection de déséquilibres.

## Architecture cible
Service de journal, moteur transactionnel PostgreSQL, API et module de réconciliation. Utiliser des types décimaux exacts, jamais des flottants binaires pour les montants.

## Défi technique
Faire respecter les invariants comptables en présence de concurrence, retries et pannes.

## MVP proposé
Créer des comptes, enregistrer des transactions équilibrées, empêcher doublons et déséquilibres, et produire un journal d'audit.

## Limite
Projet d'ingénierie pédagogique et technique. Il ne constitue pas un système bancaire certifié ni une preuve de conformité réglementaire.

## Statut honnête
Projet au catalogue ; aucune capacité n'est présentée comme implémentée.
