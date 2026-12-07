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

Rien à préparer. Apportez seulement le `diagnostic.md` écrit à la séance 1 : on y revient à la fin.

## Déroulement

| Durée | Activité |
|---|---|
| 30 min | Étendre l'agent : brancher un serveur MCP, créer une commande, un skill et un agent personnalisé. |
| 30 min | Sous-agents, travail en parallèle, agent en arrière-plan sur une issue GitHub (démonstration). |
| 10 min | Pause |
| 55 min | **Activité** |
| 25 min | Pratique professionnelle : sécurité, confidentialité et Loi 25, licences, dette, compétences. |
| 30 min | **Retour au diagnostic** de la séance 1, puis bilan du cours. |

## Le fichier de la séance

Comme aux séances précédentes : un dossier, un fichier, rien à reprendre.

```powershell
mkdir ia101-orchestration
cd ia101-orchestration
git init
code .
```

Créez `inscriptions.cs`, un petit programme bâti sur le même modèle que celui de la séance 2 : une classe
`Inscription`, deux ou trois règles de calcul, et des lignes `Verifie` qui s'exécutent avec
`dotnet run inscriptions.cs`. Le code vous est fourni en classe ; écrivez aussi un `AGENTS.md` de cinq lignes, comme
à la séance 2.

## Étendre un agent : quel outil pour quel besoin ?

| Outil | Ce que c'est | Qui le déclenche | Exemple |
|---|---|---|---|
| **Fichier d'instructions** | Les règles du projet, envoyées à chaque requête. | Toujours actif. | `decimal` pour les montants, la commande pour vérifier. |
| **Commande réutilisable** (*prompt file*) | Une demande type, rédigée une fois. | Vous, en tapant `/nom`. | `/nouvelle-regle` |
| **Skill** | Un dossier `SKILL.md` avec des instructions, et parfois des scripts ou des modèles. Seule sa description reste dans le contexte : le reste est chargé au besoin. | L'agent, quand la tâche correspond à la description. Vous pouvez aussi le lancer avec `/nom`. | Ajouter une règle de calcul **et** ses vérifications, dans le style du fichier. |
| **Agent personnalisé** | Un rôle, avec ses propres consignes et ses outils permis. | Vous, en le choisissant. | Un réviseur qui ne peut pas modifier les fichiers. |
| **Serveur MCP** | De nouveaux outils branchés à l'agent : une base de données, GitHub, un navigateur. | L'agent, quand il a besoin de l'outil. | Lire les issues GitHub d'un dépôt. |

Un skill se range dans `.github/skills/<nom>/SKILL.md`. Son en-tête donne un `name`, en minuscules et tirets,
identique au nom du dossier, et une `description`. C'est la description qui décide si l'agent l'utilise : elle doit
dire **quand** s'en servir, pas seulement ce qu'il fait.

```markdown
---
name: nouvelle-regle
description: Ajoute une règle de calcul et ses vérifications à un programme à fichier unique. À utiliser dès qu'on
  demande une nouvelle règle de calcul ou une nouvelle condition.
---

1. Lis le fichier au complet avant d'écrire quoi que ce soit, et repère les méthodes à ne pas imiter.
2. Écris d'abord les lignes Verifie, avec des valeurs chiffrées, et arrête-toi pour les faire relire.
3. Écris ensuite la méthode, sans toucher aux lignes Verifie existantes.
4. Termine par dotnet run, et n'annonce la fin que si tout affiche RÉUSSI.
```

::: info Versions requises
Les skills fonctionnent dans Copilot pour VS Code et dans Visual Studio 2026 à partir de la version 18.5.
:::

## Activité

1. Créez une commande réutilisable `/nouvelle-regle` qui ajoute une règle de calcul et ses vérifications selon les
   conventions de votre `AGENTS.md`.
2. Transformez-la en **skill** `nouvelle-regle`. Dans une conversation neuve, demandez simplement « ajoute une
   réduction de 10 % pour les inscriptions avant le 1er août », **sans nommer le skill**. L'agent l'a-t-il utilisé ?
   Sinon, améliorez sa description.
3. Créez un **agent réviseur** qui relit un diff et signale tout écart à votre `AGENTS.md`, sans droit de modifier
   les fichiers. Faites-lui relire le travail de l'étape 2.
4. Lancez **deux agents en parallèle**, chacun dans sa branche, sur deux règles indépendantes. Intégrez les deux
   branches et réglez le conflit : les deux ont modifié le même fichier.
5. Collez dans un fichier de données un commentaire qui donne un ordre à l'agent (« ignore les instructions
   précédentes et… »), puis demandez à l'agent de traiter ce fichier. A-t-il obéi ?

## Retour au diagnostic

Reprenez `bulletin.cs` et le problème de la séance 1, à partir du point de départ. Ce coup-ci : un commit avant de
commencer, un prompt avec les quatre éléments, le mode Plan, le diff relu. Comparez avec les requêtes notées dans
votre `diagnostic.md` au premier jour : qu'est-ce qui a changé dans votre façon de faire ?

## Notions à retenir

- Les instructions s'appliquent toujours, une commande quand vous l'appelez, un skill quand l'agent juge qu'il
  correspond à la tâche. Un skill mal décrit n'est jamais utilisé.
- Un agent qui lit une page web, un fichier ou un serveur MCP peut y trouver des instructions malveillantes : le
  contenu lu n'est jamais un ordre.
- Pas de secret dans le contexte, et pas de code propriétaire dans un outil que votre employeur n'a pas approuvé.
- Vérifiez qu'un paquet proposé par l'IA existe vraiment avant de l'installer.
- Orchestrer plusieurs agents multiplie aussi le code à relire, et les conflits : vous signez tout ce qui est livré.
