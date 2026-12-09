import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'fr-FR',
  title: 'JS/TS Engineering Lab',
  description: 'Documentation centrale des projets du JS/TS Engineering Lab.',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: '/lab-mark.svg',
    siteTitle: 'JS/TS Engineering Lab',
    search: { provider: 'local' },
    nav: [
      { text: 'Programme', link: '/programme/' },
      { text: 'Projets', link: '/projets/' },
      { text: 'Architecture', link: '/architecture/' },
      { text: 'Standards', link: '/standards/' },
      { text: 'Roadmap', link: '/roadmap/' },
    ],
    sidebar: [
      { text: 'Programme', items: [{ text: 'Charte et gouvernance', link: '/programme/' }, { text: 'Roadmap globale', link: '/roadmap/' }] },
      { text: 'Projets', collapsed: false, items: [
        { text: 'Catalogue', link: '/projets/' },
        { text: '01 · FlowMind', link: '/projets/flowmind/' },
        { text: '02 · SupplyLens', link: '/projets/supplylens/' },
        { text: '03 · TracePilot', link: '/projets/tracepilot/' },
        { text: '04 · SyncForge', link: '/projets/syncforge/' },
        { text: '05 · SecretOps', link: '/projets/secretops/' },
        { text: '06 · LedgerCore', link: '/projets/ledgercore/' },
        { text: '07 · TrustMesh', link: '/projets/trustmesh/' },
        { text: '08 · AgentGrid', link: '/projets/agentgrid/' },
        { text: '09 · DataWeave', link: '/projets/dataweave/' },
        { text: '10 · VariantX', link: '/projets/variantx/' },
      ] },
      { text: 'Ingénierie', items: [{ text: 'Architecture de référence', link: '/architecture/' }, { text: 'Standards', link: '/standards/' }] },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/digitaleflex/js-ts-engineering-lab' }],
    footer: { message: 'Construire des systèmes. Démontrer la maîtrise.', copyright: '© 2026 JS/TS Engineering Lab · EFLEX' },
    editLink: { pattern: 'https://github.com/digitaleflex/js-ts-engineering-lab/edit/main/docs/:path', text: 'Modifier cette page sur GitHub' },
  },
})
