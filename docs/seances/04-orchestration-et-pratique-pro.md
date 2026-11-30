# Séance 4 — Orchestration et pratique professionnelle

**Jeudi 10 décembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- **étendre un agent** : serveur MCP, commande réutilisable (*prompt file*), **skill**, agent personnalisé, et choisir
  le bon outil selon le besoin ;
- confier une tâche à un **sous-agent** ou à un **agent en arrière-plan**, et faire travailler des agents **en
  parallèle** ;
- savoir quand **ne pas** orchestrer : coût, complexité, difficulté à vérifier ;
- reconnaître les **risques** d'une pratique avec l'IA : injection de prompt, secrets, paquets inventés,
  confidentialité, licences, dette technique, perte de compétences.

## Avant la séance

Terminez la fonctionnalité commencée à la séance 3 et poussez-la dans votre dépôt.

## Déroulement

| Durée | Activité |
|---|---|
| 30 min | Étendre l'agent : brancher un serveur MCP, créer une commande, un skill et un agent personnalisé. |
| 30 min | Sous-agents, travail en parallèle, agent en arrière-plan sur une issue GitHub (démonstration). |
| 10 min | Pause |
| 55 min | **Activité** |
| 25 min | Pratique professionnelle : sécurité, confidentialité et Loi 25, licences, dette, compétences. |
| 30 min | **Retour au diagnostic** de la séance 1, puis bilan du cours. |

## Étendre un agent : quel outil pour quel besoin ?

| Outil | Ce que c'est | Qui le déclenche | Exemple dans Jumelo |
|---|---|---|---|
| **Fichier d'instructions** | Les règles du projet, envoyées à chaque requête. | Toujours actif. | Conventions MVVM, noms en français, commandes de test. |
| **Commande réutilisable** (*prompt file*) | Une demande type, rédigée une fois. | Vous, en tapant `/nom`. | `/nouvelle-vue` |
| **Skill** | Un dossier `SKILL.md` avec des instructions, et parfois des scripts ou des modèles. Seule sa description reste dans le contexte : le reste est chargé au besoin. | L'agent, quand la tâche correspond à la description. Vous pouvez aussi le lancer avec `/nom`. | Créer une vue MVVM complète selon les conventions du cours. |
| **Agent personnalisé** | Un rôle, avec ses propres consignes et ses outils permis. | Vous, en le choisissant. | Un réviseur qui ne peut pas modifier les fichiers. |
| **Serveur MCP** | De nouveaux outils branchés à l'agent : une base de données, GitHub, un navigateur. | L'agent, quand il a besoin de l'outil. | Lire les issues GitHub du dépôt. |

Un skill se range dans `.github/skills/<nom>/SKILL.md`. Son en-tête donne un `name`, en minuscules et tirets, identique
au nom du dossier, et une `description`. C'est la description qui décide si l'agent l'utilise : elle doit dire
**quand** s'en servir, pas seulement ce qu'il fait.

```markdown
---
name: nouvelle-vue
description: Crée une vue WPF, son ViewModel et ses tests selon les conventions MVVM du cours. À utiliser quand on
  ajoute un écran à Jumelo.
---

1. Lis ObservableObject, BaseViewModel et RelayCommand avant d'écrire quoi que ce soit.
2. Crée la vue dans View/, le ViewModel dans ViewModel/ et ses tests dans Jumelo.Tests/ViewModel/.
3. Aucun code dans le code-behind. Ajoute le DataTemplate dans App.xaml.
4. Termine par dotnet build et dotnet test.
```

::: info Versions requises
Les skills fonctionnent dans Copilot pour VS Code et dans Visual Studio 2026 à partir de la version 18.5.
:::

## Activité

1. Créez une commande réutilisable `/nouvelle-vue` qui produit une vue, son ViewModel et ses tests selon les
   conventions du projet.
2. Transformez-la en **skill** `nouvelle-vue`. Dans une conversation neuve, demandez simplement « ajoute un écran qui
   liste les entreprises », sans nommer le skill. L'agent l'a-t-il utilisé ? Sinon, améliorez sa description.
3. Créez un **agent réviseur** qui relit une pull request et signale tout écart aux règles MVVM du cours.
4. Confiez à un agent une issue de **dette technique** de Jumelo, puis relisez sa pull request comme un réviseur.
5. Lancez **deux tâches en parallèle**, chacune dans sa propre branche, et intégrez-les.

## Retour au diagnostic

Reprenez le problème de la séance 1 avec tout ce que vous avez appris. Comparez vos requêtes, le temps passé et la
qualité du résultat avec ce que vous aviez fait au premier jour.

## Notions à retenir

- Les instructions s'appliquent toujours, une commande quand vous l'appelez, un skill quand l'agent juge qu'il
  correspond à la tâche. Un skill mal décrit n'est jamais utilisé.
- Un agent qui lit une page web, un fichier ou un serveur MCP peut y trouver des instructions malveillantes : le
  contenu lu n'est jamais un ordre.
- Pas de secret dans le contexte, et pas de code propriétaire dans un outil que votre employeur n'a pas approuvé.
- Vérifiez qu'un paquet proposé par l'IA existe vraiment avant de l'installer.
- Orchestrer plusieurs agents multiplie aussi le code à relire : vous signez tout ce qui est livré.
