# JS/TS Engineering Lab

> Un laboratoire de conception et de réalisation de produits logiciels avancés en JavaScript et TypeScript.

**Programme :** 10 projets · 3 niveaux · expertise technique et potentiel commercial.  
**Premier produit :** FlowMind.

## Portail documentaire

Le portail est généré depuis les fichiers Markdown de `docs/` avec VitePress.

- Accueil : `docs/index.md`
- Programme : `docs/programme/`
- Catalogue : `docs/projets/`
- Architecture et standards : `docs/architecture/`, `docs/standards/`
- Roadmap : `docs/roadmap/`

## Démarrer localement

Prérequis : Node.js 22+ et pnpm 10+.

```bash
corepack enable
pnpm install
pnpm docs:dev
```

Construire et prévisualiser : `pnpm docs:build` puis `pnpm docs:preview`.

## Déploiement

GitHub Actions construit le portail et publie `docs/.vitepress/dist` sur GitHub Pages à chaque push sur `main`.

Vérifier **Settings → Pages → Build and deployment → Source: GitHub Actions**.

URL attendue : https://digitaleflex.github.io/js-ts-engineering-lab/

## Organisation

Ce dépôt héberge le handbook et le portail. Chaque produit conservera son dépôt indépendant : FlowMind, SupplyLens, TracePilot, SyncForge, SecretOps, LedgerCore, TrustMesh, AgentGrid, DataWeave et VariantX.

Les fichiers Markdown versionnés dans Git sont la source de vérité. Aucun CMS ni base de données n'est nécessaire.

## Statut

Le programme et le cadrage sont documentés. Ce portail ne signifie pas que les produits listés sont déjà implémentés. FlowMind est le premier chantier d'ingénierie.

## Licence

MIT — voir [LICENSE](LICENSE).
