# Standards d'ingénierie

## TypeScript

- Activer `strict`, `noUncheckedIndexedAccess` et `exactOptionalPropertyTypes` lorsque l'écosystème le permet.
- Éviter `any` hors frontières explicitement justifiées.
- Valider les entrées au runtime ; les types TypeScript seuls ne valident pas les données externes.
- Séparer domaine, application, infrastructure et transport.

## API

- Contrats OpenAPI avant implémentation publique.
- Validation d'entrée et de sortie.
- Erreurs stables et documentées.
- Pagination, idempotence et rate limiting selon le cas d'usage.
- Autorisation au niveau des ressources, pas seulement des routes.

## Données

- Migrations versionnées et testées.
- Contraintes en base pour les invariants critiques.
- Transactions courtes.
- Index fondés sur des requêtes observées.
- Sauvegarde et restauration testées.

## Tests

- Unitaires : règles métier et transitions d'état.
- Intégration : base, transactions, queue, connecteurs.
- E2E : parcours critiques.
- Résilience : pannes, retries, redémarrages et concurrence.
- Sécurité : contrôle d'accès, injection, SSRF, secrets, abus de ressources.

## Revue de code

Chaque PR doit expliquer le problème, le choix retenu, les risques, les tests exécutés et les limites restantes. Aucun statut « validé » ne doit être annoncé sans résultat de test disponible.
