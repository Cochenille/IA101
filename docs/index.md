---
layout: home
title: IA101 — Développer avec l'IA
hero:
  name: IA101
  text: Développer avec l'IA, de façon professionnelle
  tagline: Bien utiliser un agent d'IA, sur de vrais petits problèmes.
  actions:
    - theme: brand
      text: Séance 3
      link: /seances/03-developpement-guide-par-la-spec
---

<section id="seance-3">
<div class="relative flex py-5 items-center mt-10">
   <div class="grow border-t border-gray-400"></div>
   <span class="shrink mx-4 text-gray-400">Séance 3 — lundi 7 décembre</span>
  <div class="grow border-t border-gray-400"></div>
</div>
<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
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
        title: 'Les frais de retard de la bibliothèque, en équipe de deux',
        description: 'De la spécification au code, avec Spec Kit.'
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
        title: 'La paie des moniteurs, en TDD',
        description: 'Un fichier d\'instructions, puis la boucle agentique de bout en bout.'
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
        title: 'Diagnostic : le bulletin qui refuse un 60',
        description: 'Tout se fait en classe, rien à remettre.'
      }
    ]"
  />
</div>
</section>
