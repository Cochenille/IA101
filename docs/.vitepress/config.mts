import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

// Séances du cours. Passer « publiee » à true pour rendre une séance visible sur le site.
// Une séance non publiée n'est pas générée du tout : aucun lien, aucune page, rien dans la recherche.
const seances = [
  { fichier: "01-comprendre-la-machine", court: "1 — Comprendre la machine", long: "1 — Comprendre la machine et bien formuler sa demande", publiee: true },
  { fichier: "02-contexte-et-boucle-agentique", court: "2 — Contexte et boucle agentique", long: "2 — Contexte et boucle agentique", publiee: false },
  { fichier: "03-developpement-guide-par-la-spec", court: "3 — Développement guidé par la spec", long: "3 — Développement guidé par la spécification", publiee: false },
  { fichier: "04-orchestration-et-pratique-pro", court: "4 — Orchestration et pratique pro", long: "4 — Orchestration et pratique professionnelle", publiee: false },
];
const publiees = seances.filter((s) => s.publiee);

// https://vitepress.dev/reference/site-config
export default withMermaid(
  defineConfig({
    base: "/IA101/",
    srcExclude: seances.filter((s) => !s.publiee).map((s) => `seances/${s.fichier}.md`),
    lang: "fr-CA",
    cleanUrls: true,
    title: "IA101",
    description:
      "Développer avec l'IA de façon professionnelle — Plan de cours, séances, calendrier et projet fil rouge",
    themeConfig: {
      // logo: "/logos/logo.png",

      nav: [
        { text: "Plan de cours", link: "/plan-cours/" },
        { text: "Calendrier", link: "/plan-cours/calendrier" },
        {
          text: "Séances",
          items: publiees.map((s) => ({ text: s.court, link: `/seances/${s.fichier}` })),
        },
        { text: "Jumelo", link: "https://github.com/Cochenille/Jumelo" },
      ],

      sidebar: [
        {
          text: "Documents généraux",
          items: [
            { text: "Plan de cours", link: "/plan-cours/" },
            { text: "Calendrier", link: "/plan-cours/calendrier" },
          ],
        },
        {
          text: "Séances",
          collapsed: false,
          items: publiees.map((s) => ({ text: s.long, link: `/seances/${s.fichier}` })),
        },
        {
          text: "Projet fil rouge",
          items: [{ text: "Jumelo sur GitHub", link: "https://github.com/Cochenille/Jumelo" }],
        },
      ],

      outline: { level: [2, 3], label: "Sur cette page" },
      docFooter: { prev: "Page précédente", next: "Page suivante" },
      darkModeSwitchLabel: "Apparence",
      sidebarMenuLabel: "Menu",
      returnToTopLabel: "Retour en haut",

      search: {
        provider: "local",
      },
    },

    // Sans ceci, le serveur de dev affiche une page blanche
    // (fastdom, utilisé par mermaid, n'a pas d'export par défaut en ESM).
    vite: {
      optimizeDeps: {
        include: ["fastdom", "fastdom/extensions/fastdom-promised.js"],
      },
    },
  })
);
