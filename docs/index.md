---
layout: home
title: IA101 — Développer avec l'IA
hero:
  name: IA101
  text: Développer avec l'IA, de façon professionnelle
  tagline: Bien utiliser un agent d'IA, sur un vrai projet.
  actions:
    - theme: brand
      text: Séance 3
      link: /seances/03-developpement-guide-par-la-spec
    - theme: alt
      text: Jumelo
      link: https://github.com/Cochenille/Jumelo
---

<section id="seance-3">
<div class="relative flex py-5 items-center mt-10">
   <div class="grow border-t border-gray-400"></div>
   <span class="shrink mx-4 text-gray-400">Séance 3 — lundi 7 décembre</span>
  <div class="grow border-t border-gray-400"></div>
</div>
<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
  <WeeklyTodo
    title="Avant la séance"
    subtitle="À faire de votre côté avant lundi."
    :steps="[
      {
        title: 'Terminer la pull request de la séance 2',
        description: 'Les offres qui conviennent, fusionnées dans main, pipeline vert.'
      },
      {
        title: 'Installer uv, puis GitHub Spec Kit',
        description: 'Dans un terminal : winget install astral-sh.uv, puis, dans un nouveau terminal, uv tool install specify-cli. Vérifiez avec specify version.',
        links: [
          { text: 'Spec Kit sur GitHub', href: 'https://github.com/github/spec-kit', variant: 'secondary' }
        ]
      }
    ]"
  />

  <WeeklyTodo
    title="En classe"
    subtitle="Activités réalisées pendant la séance."
    :steps="[
      {
        title: 'Séance 3 — Développement guidé par la spécification',
        time: '3 h',
        links: [
          { text: 'Plan de la séance', href: '/seances/03-developpement-guide-par-la-spec', variant: 'primary' }
        ]
      },
      {
        title: 'Choix préférés et jumelage automatique, en équipe de deux',
        description: 'Spécification, plan, tâches et premier récit implémenté avant la séance 4.'
      }
    ]"
  />
</div>
</section>

<section id="seance-2">
<div class="relative flex py-5 items-center mt-10">
   <div class="grow border-t border-gray-400"></div>
   <span class="shrink mx-4 text-gray-400">Séance 2 — jeudi 3 décembre</span>
  <div class="grow border-t border-gray-400"></div>
</div>
<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
  <WeeklyTodo
    title="En classe"
    subtitle="Activités réalisées pendant la séance."
    :steps="[
      {
        title: 'Séance 2 — Contexte et boucle agentique',
        time: '3 h',
        links: [
          { text: 'Plan de la séance', href: '/seances/02-contexte-et-boucle-agentique', variant: 'primary' }
        ]
      },
      {
        title: 'Les offres qui conviennent, en TDD',
        description: 'Pull request à terminer avant la séance 3.'
      }
    ]"
  />
</div>
</section>

<section id="seance-1">
<div class="relative flex py-5 items-center mt-10">
   <div class="grow border-t border-gray-400"></div>
   <span class="shrink mx-4 text-gray-400">Séance 1 — lundi 30 novembre</span>
  <div class="grow border-t border-gray-400"></div>
</div>
<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
  <WeeklyTodo
    title="Avant la séance"
    subtitle="À faire de votre côté avant lundi."
    :steps="[
      {
        title: 'Activer GitHub Copilot avec GitHub Education',
        description: 'La demande peut prendre quelques jours à être approuvée : faites-la tout de suite.',
        links: [
          { text: 'GitHub Education', href: 'https://education.github.com/', variant: 'secondary' }
        ]
      },
      {
        title: 'Installer Visual Studio 2026 et le SDK .NET 10',
        description: 'Vérifiez avec la commande dotnet --list-sdks.',
        links: [
          { text: 'Visual Studio', href: 'https://visualstudio.microsoft.com/', variant: 'secondary' },
          { text: 'SDK .NET', href: 'https://dotnet.microsoft.com/download', variant: 'secondary' }
        ]
      },
      {
        title: 'Lire la mise en situation de Jumelo',
        links: [
          { text: 'Jumelo sur GitHub', href: 'https://github.com/Cochenille/Jumelo', variant: 'secondary' }
        ]
      }
    ]"
  />

  <WeeklyTodo
    title="En classe"
    subtitle="Activités réalisées pendant la séance."
    :steps="[
      {
        title: 'Séance 1 — Comprendre la machine et bien formuler son prompt',
        time: '3 h',
        links: [
          { text: 'Plan de la séance', href: '/seances/01-comprendre-la-machine', variant: 'primary' }
        ]
      },
      {
        title: 'Créer votre dépôt à partir du template Jumelo',
        links: [
          { text: 'Use this template', href: 'https://github.com/Cochenille/Jumelo', variant: 'primary' }
        ]
      }
    ]"
  />
</div>
</section>
