---
layout: home
title: IA101 — Développer avec l'IA
hero:
  name: IA101
  text: Développer avec l'IA, de façon professionnelle
  tagline: Bien utiliser un agent d'IA, sur de vrais petits problèmes.
  actions:
    - theme: brand
      text: Commencer — Séance 1
      link: /seances/01-comprendre-la-machine
---

<section id="requis">
<div class="relative flex py-5 items-center mt-10">
   <div class="grow border-t border-gray-400"></div>
   <span class="shrink mx-4 text-gray-400">Ce qu'il faut pour suivre les quatre séances</span>
  <div class="grow border-t border-gray-400"></div>
</div>

<p class="mx-auto mb-8 max-w-3xl text-center text-base leading-7" style="color: var(--vp-c-text-2)">
  Les quatre séances se font en classe, sur de petits exemples d'une page. Il n'y a qu'un seul vrai prérequis :
  un poste où <strong style="color: var(--vp-c-text-1)">Copilot et le SDK .NET répondent dès la première séance</strong>.
  La demande GitHub Education peut prendre quelques jours à être approuvée — c'est la seule chose qui ne se règle pas
  le matin même.
</p>

<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
  <WeeklyTodo
    title="À installer avant la séance 1"
    subtitle="Trois gestes, et votre poste est prêt."
    :steps="[
      {
        title: 'Activer GitHub Copilot avec GitHub Education',
        description: 'La demande peut prendre quelques jours à être approuvée : faites-la tout de suite. Copilot doit être actif sur votre compte dès la séance 1.',
        links: [
          { text: 'GitHub Education', href: 'https://education.github.com/', variant: 'secondary' }
        ]
      },
      {
        title: 'Installer Visual Studio 2026 et le SDK .NET 10',
        description: 'Visual Studio 2026 en version 18.5 ou plus récente : les skills de la séance 4 en ont besoin. Vérifiez le SDK avec la commande dotnet --list-sdks.',
        links: [
          { text: 'Visual Studio', href: 'https://visualstudio.microsoft.com/', variant: 'secondary' },
          { text: 'SDK .NET', href: 'https://dotnet.microsoft.com/download', variant: 'secondary' }
        ]
      },
      {
        title: 'Ouvrir Copilot en mode Agent, une fois',
        description: 'Dans Visual Studio, ouvrez la fenêtre Copilot Chat et choisissez le mode Agent. Si vous le voyez, votre poste est prêt.',
        links: []
      }
    ]"
  />

  <WeeklyTodo
    title="Rien d'autre à préparer"
    subtitle="Tout le reste est fourni ou s'installe en classe."
    :steps="[
      {
        title: 'Le code de chaque séance est donné au complet',
        description: 'Chaque séance travaille sur un exemple d\'une page, à copier-coller depuis son plan. Aucun projet à reprendre d\'une séance à l\'autre.',
        links: []
      },
      {
        title: 'Spec Kit et uv s\'installent en classe',
        description: 'Deux commandes, cinq minutes, au début de la séance 3. Rien à faire d\'avance.',
        links: []
      },
      {
        title: 'Rien à remettre',
        description: 'Les quatre séances se font et se terminent en classe. Le dossier de travail se jette à la fin.',
        links: []
      },
      {
        title: 'À apporter à la séance 4',
        description: 'Le fichier diagnostic.md écrit à la séance 1 : on y compare votre façon de travailler avant et après le cours.',
        links: []
      }
    ]"
  />
</div>
</section>
