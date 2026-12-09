# AgentGrid — Autonomous Agent Runtime

**Niveau :** Frontier Engineering · **Statut :** Planned

## Vision
Fournir un runtime contrôlé pour exécuter, superviser et auditer des agents IA qui utilisent des outils.

## Capacités envisagées
- Registre d'agents et d'outils.
- Permissions par outil.
- Budgets et limites d'exécution.
- Mémoire structurée.
- Traces d'appels d'outils.
- Sandbox pour tâches non fiables.
- Arrêt et révocation.

## Architecture cible
Control plane, runtime, tool registry, workers isolés, stockage de mémoire et observabilité.

## Défi technique
Les modèles peuvent produire des sorties imprévisibles : toute action à effet doit être validée par une politique indépendante du modèle.

## MVP proposé
Un agent qui appelle deux outils dans un environnement isolé, avec approbation, budget et audit. Ne pas exécuter arbitrairement du code non fiable dans le processus API.

## Statut honnête
Projet au catalogue ; aucune capacité n'est présentée comme implémentée.
