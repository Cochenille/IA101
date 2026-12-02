---
outline: [2, 3]
---

<script setup>
const garderOuRetirer = [
  {
    question: "Cette ligne a-t-elle sa place dans le fichier d'instructions de Jumelo ?",
    code: "Écris du code propre, clair et bien commenté.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 1,
    explication: "L'agent croit déjà écrire du code propre : la ligne ne change rien. Dites plutôt ce que « propre » veut dire chez vous : noms en français, pas de concaténation pour l'affichage, pas de logique dupliquée.",
  },
  {
    question: "Et celle-ci ?",
    code: "Les ViewModels héritent de BaseViewModel et utilisent notre RelayCommand. N'ajoute pas CommunityToolkit.Mvvm.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "C'est exactement ce que l'agent ne peut pas deviner : la plupart des projets WPF qu'il a vus utilisent CommunityToolkit. Sans cette ligne, il risque de l'ajouter.",
  },
  {
    question: "Et celle-ci ?",
    code: "Voici la liste des 60 fichiers du projet et ce que contient chacun : …",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 2,
    explication: "L'agent peut explorer le projet lui-même. Cette liste coûte des tokens à chaque requête et deviendra fausse au premier fichier ajouté. Indiquez plutôt l'organisation en deux ou trois lignes.",
  },
  {
    question: "Et celle-ci ?",
    code: "Pour connaître la date du jour, utilise IHorloge. N'utilise jamais DateTime.Now ni DateTime.Today.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "Une règle courte, précise, propre au projet, et qui rend le code testable. L'agent ne la devinera pas : DateTime.Now est la suite la plus probable.",
  },
  {
    question: "Et celle-ci ?",
    code: "Chaîne de connexion de la base de production : Server=sql.cegep.local;User=admin;Password=…",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 2,
    explication: "Jamais de secret dans le contexte : le fichier est envoyé au fournisseur du modèle à chaque requête, et il est commité dans le dépôt.",
  },
  {
    question: "Et la dernière ?",
    code: "Avant de dire que tu as terminé, exécute dotnet build puis dotnet test. Les deux doivent réussir, sans avertissement.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "C'est la ligne la plus utile du fichier : elle donne à l'agent un critère de réussite qu'il peut vérifier lui-même, pour toutes les demandes.",
  },
];

const continuerOuRepartir = [
  {
    question: "Le compteur de jours est terminé et commité. Vous voulez maintenant corriger un bogue dans l'écran Offres.",
    choix: ["Continuer la conversation", "Nouvelle conversation", "Nouvelle conversation, avec un résumé"],
    bonne: 1,
    explication: "Nouvelle tâche, nouvelle conversation. Tout ce qui concerne le compteur ne ferait qu'encombrer le contexte.",
  },
  {
    question: "L'agent vient de proposer un plan. Vous voulez qu'il change l'étape 3.",
    choix: ["Continuer la conversation", "Nouvelle conversation", "Nouvelle conversation, avec un résumé"],
    bonne: 0,
    explication: "Le plan est frais et le contexte est court : c'est le bon moment pour corriger le tir.",
  },
  {
    question: "Après une heure sur la même tâche, l'agent réintroduit pour la troisième fois une erreur que vous aviez corrigée.",
    choix: ["Continuer la conversation", "Nouvelle conversation", "Nouvelle conversation, avec un résumé"],
    bonne: 2,
    explication: "Vous êtes dans la dumb zone, et les essais ratés pèsent dans le contexte. Faites résumer ce qui est acquis et ce qui reste, puis repartez à neuf avec ce résumé.",
  },
];

const bilan = [
  {
    question: "Que doit contenir en priorité un fichier d'instructions comme AGENTS.md ?",
    choix: [
      "Une description complète de chaque fichier du projet.",
      "Ce que l'agent ne peut pas deviner en lisant le code : conventions, interdits, commandes pour vérifier.",
      "Le rôle de l'agent, par exemple « Tu es un développeur senior ».",
      "Les secrets nécessaires pour se connecter à la base de données.",
    ],
    bonne: 1,
    explication: "Le fichier est envoyé à chaque requête : chaque ligne doit changer le comportement de l'agent. Ce qu'il peut trouver lui-même n'a pas besoin d'y être.",
  },
  {
    question: "Sans qu'on le lui demande, l'agent a mis du code dans le code-behind du tableau de bord. L'explication la plus probable ?",
    choix: [
      "Le modèle ne connaît pas MVVM.",
      "Il a imité le code qu'il avait sous les yeux, et rien ne lui disait que c'était à éviter.",
      "Le code-behind est plus rapide à l'exécution.",
      "Visual Studio l'a forcé à le faire.",
    ],
    bonne: 1,
    explication: "Le code qu'il lit fait partie du contexte : la suite la plus probable ressemble à ce qui l'entoure, dette comprise. Une consigne écrite fait le contrepoids.",
  },
  {
    question: "Pourquoi faire écrire les tests en premier, et vérifier qu'ils échouent avant de coder ?",
    choix: [
      "Parce que les tests s'exécutent plus vite que le code.",
      "Pour que les tests décrivent ce que le code doit faire, et pour prouver qu'ils détectent l'absence de la fonctionnalité.",
      "Parce que l'agent ne sait pas écrire de tests après le code.",
      "Pour augmenter la couverture de code.",
    ],
    bonne: 1,
    explication: "Des tests écrits après le code, par le même agent, décrivent ce que le code fait, y compris ses erreurs. Un test qui n'a jamais été rouge ne prouve rien.",
  },
  {
    question: "Quel est l'intérêt principal de planifier avant de coder ?",
    choix: [
      "Le plan remplace les tests.",
      "L'agent code plus vite.",
      "Repérer une mauvaise compréhension quand elle ne coûte encore que quelques lignes de texte.",
      "Copilot l'exige pour les tâches longues.",
    ],
    bonne: 2,
    explication: "Corriger une ligne d'un plan prend dix secondes. Corriger le même malentendu dans 200 lignes de code, beaucoup plus.",
  },
  {
    question: "Tous les tests passent, mais la nouvelle liste ne s'affiche pas à l'écran. Que s'est-il probablement passé ?",
    choix: [
      "Les tests sont mal écrits.",
      "Un problème dans la vue ou le binding, que ni les tests du ViewModel ni l'agent ne peuvent voir.",
      "Le compilateur a ignoré la vue.",
      "Il faut redémarrer VS Code.",
    ],
    bonne: 1,
    explication: "Les tests vérifient le ViewModel, pas le XAML. Une erreur de binding ne fait échouer ni la compilation ni les tests : il faut lancer l'application et regarder.",
  },
];
</script>

# Séance 2 — Contexte et boucle agentique

**Jeudi 3 décembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- donner à un agent le **bon contexte** : un fichier d'instructions pour le projet, les bons fichiers pour la tâche, la
  documentation à jour ;
- savoir quand **repartir d'une nouvelle conversation** plutôt que d'allonger celle en cours ;
- suivre la séquence **explorer → planifier → coder → vérifier**, et relire un plan avant de laisser l'agent coder ;
- donner à l'agent **un moyen de vérifier son propre travail** (compilation, tests) et travailler en **TDD** avec lui.

## Avant la séance

- Le test rouge de la séance 1 est corrigé, et la correction est poussée sur `main` dans votre dépôt Jumelo.
- **VS Code** est installé. Ouvrez votre dépôt Jumelo (`code .` à la racine) et acceptez les extensions recommandées :
  **C# Dev Kit** et **GitHub Copilot Chat**. Connectez-vous à GitHub dans VS Code pour activer Copilot.
- `Ctrl+Maj+B` compile la solution et `F5` lance l'application.

À partir de cette séance, **VS Code devient votre poste de pilotage de l'agent**. Visual Studio reste utile pour
retoucher les vues XAML avec le designer.

## Déroulement

| Durée | Activité |
|---|---|
| 10 min | [**Retour sur la séance 1**](#_1-retour-sur-la-seance-1) |
| 45 min | [**Ce que l'agent voit**](#_2-ce-que-l-agent-voit) : la même demande sans, puis avec un fichier d'instructions. |
| 10 min | Pause |
| 20 min | [**Explorer, planifier, coder, vérifier**](#_3-explorer-planifier-coder-verifier) : le mode Plan. |
| 15 min | [**La boucle de vérification**](#_4-la-boucle-de-verification) : compilation, tests, TDD avec un agent. |
| 70 min | [**Activité**](#_5-activite-les-offres-qui-conviennent-en-tdd) : les offres qui conviennent, en TDD. |
| 10 min | [**Bilan**](#_6-bilan) |

## 1. Retour sur la séance 1

Ouvrez votre `diagnostic.md` et votre correction du test rouge.

- Dans votre correction, quels fichiers ont changé ? Le fichier de test est-il intact ?
- Votre requête réécrite avait les quatre éléments. Lesquels étaient **les mêmes** que ceux de votre voisin ?
- Lesquels allez-vous devoir **répéter** dans chaque demande, pour toutes les tâches de Jumelo ?

::: tip Le fil de la séance
Les éléments qui reviennent à chaque demande (le contexte du projet, ses contraintes, comment vérifier) n'ont rien à
faire dans vos demandes : ils vont dans un fichier que l'agent lit à chaque fois. C'est le sujet de la première heure.
:::

## 2. Ce que l'agent voit

### Expérience, partie 1 : sans instructions (10 min)

Vous allez faire deux fois la même demande, avant et après avoir écrit un fichier d'instructions, puis comparer.

1. Dans le terminal de VS Code, à la racine du dépôt, créez une branche pour l'essai :

   ```powershell
   git switch -c essai-sans-instructions
   ```

2. Ouvrez le chat de Copilot (`Ctrl+Alt+I`), choisissez le mode **Agent** et commencez une **nouvelle conversation**.
   Envoyez exactement cette demande, volontairement courte :

   > Ajoute au tableau de bord le nombre de jours qui restent avant le début des stages.

3. Laissez l'agent finir. Acceptez ses modifications, puis faites un commit et revenez sur `main` :

   ```powershell
   git add -A
   git commit -m "Essai sans instructions"
   git switch main
   ```

4. Dans un fichier `comparaison.md` à la racine du dépôt, remplissez la colonne « Sans instructions » :

```markdown
# Comparaison — séance 2

| | Sans instructions | Avec instructions |
|---|---|---|
| Où est le calcul (vue, code-behind, ViewModel, modèle) ? | | |
| Comment la date du jour est-elle obtenue ? | | |
| Un test a-t-il été ajouté ? Lequel ? | | |
| L'agent a-t-il lancé `dotnet build` ? `dotnet test` ? | | |
| Paquets ajoutés | | |
| Nombre de fichiers modifiés | | |
```

`git show --stat essai-sans-instructions` liste les fichiers modifiés par l'essai.

### Ce que l'agent reçoit à chaque requête

Rappel de la séance 1 : le modèle n'a aucune mémoire. À chaque requête, l'outil assemble un contexte et le lui envoie.
Dans Copilot, ce contexte contient, dans l'ordre :

| Couche | D'où elle vient | Qui la contrôle |
|---|---|---|
| Consignes de l'outil | Copilot : comment utiliser ses outils, comment répondre. | Personne dans le projet |
| **Fichier d'instructions** | `AGENTS.md` ou `.github/copilot-instructions.md`, envoyé **à chaque requête**. | **Vous, une fois pour le projet** |
| Votre demande et la conversation | Ce que vous avez écrit, ce que l'agent a répondu. | Vous, à chaque demande |
| Fichiers joints | Ce que vous avez ajouté avec `#` ou le bouton **Add Context**. | Vous, à chaque demande |
| Résultats des outils | Les fichiers que l'agent a lus, ses recherches, la sortie des commandes. | L'agent |

Regardez la dernière ligne. Pour ajouter le compteur, l'agent a probablement lu `TableauDeBordView.xaml.cs`, où l'équipe
précédente a mis tous les calculs dans le code-behind. **Le code qu'il lit devient une partie du contexte**, et la suite
la plus probable ressemble à ce qui l'entoure, dette comprise. Si rien ne dit que ce code est à éviter, l'agent
l'imite.

### Le fichier d'instructions

Un fichier d'instructions contient ce qui vaut pour **toutes** les demandes du projet. Vous le connaissez déjà : le TP3
avait un `AGENTS.md`. Jumelo n'en a pas : vous allez l'écrire.

| Fichier | Quand il est envoyé | À quoi il sert |
|---|---|---|
| `AGENTS.md`, à la racine | À chaque requête. | Les règles du projet. Format ouvert, lu aussi par d'autres agents que Copilot. |
| `.github/copilot-instructions.md` | À chaque requête. | Même rôle, propre à Copilot. Choisissez l'un **ou** l'autre. |
| `.github/instructions/*.instructions.md` | Quand l'agent travaille sur un fichier qui correspond au motif `applyTo`. | Des règles pour un type de fichier : les tests, les vues XAML. |

Ce qu'on y met : **ce que l'agent ne peut pas deviner en lisant le code**.

- Les **commandes** pour compiler et tester.
- Les **conventions** qui ne sont pas les plus courantes : nos classes MVVM maison plutôt que CommunityToolkit,
  `IHorloge` plutôt que `DateTime.Now`.
- Les **interdits** : pas de code-behind, pas de nouveau paquet sans le demander, ne jamais affaiblir un test.
- Ce qui ne doit **pas** être imité : le code-behind du tableau de bord est de la dette.
- Comment **vérifier** avant de dire que c'est fini.

Ce qu'on n'y met pas : ce que l'agent trouve seul (la liste des fichiers), les généralités (« écris du code propre »),
les secrets. Chaque ligne coûte des tokens à **chaque** requête : visez une page, pas plus.

**Exercice : garder ou retirer ? (5 min)**

<QuizRapide titre="Garder ou retirer ?" :questions="garderOuRetirer" />

### Expérience, partie 2 : avec instructions (20 min)

1. Sur `main`, créez `AGENTS.md` à la racine du dépôt. Partez de ce gabarit et complétez chaque section à partir du
   README, du code et de ce que vous avez observé dans votre essai :

```markdown
# Jumelo — instructions pour les agents

Application WPF (.NET 10) du Service des stages. Les règles d'affaires sont dans le README.

## Commandes

- Compiler : `dotnet build` (0 erreur, 0 avertissement)
- Tester : `dotnet test`

## Architecture et conventions

- MVVM avec nos classes maison : `ObservableObject`, `BaseViewModel`, `RelayCommand`. Pas de CommunityToolkit.Mvvm.
- …

## Tests

- …

## Interdits

- …

## Avant de terminer

- …
```

2. Les règles des tests ne servent que dans `Jumelo.Tests`. Déplacez-les dans un fichier
   `.github/instructions/tests.instructions.md` :

```markdown
---
applyTo: "Jumelo.Tests/**/*.cs"
---

- xUnit et Moq. Un fichier de tests par classe, dans le même dossier que dans le projet.
- Nom des tests : Methode_Situation_ResultatAttendu.
- …
```

3. Faites un commit des deux fichiers sur `main`, puis créez une seconde branche d'essai :

   ```powershell
   git add AGENTS.md .github/instructions
   git commit -m "Ajouter les instructions pour les agents"
   git switch -c essai-avec-instructions
   ```

4. **Nouvelle conversation**, mode Agent, **exactement la même demande**. Quand l'agent a fini, dépliez la liste des
   **références** de sa réponse : votre `AGENTS.md` doit y apparaître. Commitez, revenez sur `main`, puis remplissez
   la colonne « Avec instructions ».

5. Comparez avec votre voisin. Ajoutez au bas de `comparaison.md` la ligne de votre `AGENTS.md` qui a eu **le plus
   d'effet**, et une règle que l'agent n'a **pas** respectée.

::: details Ce qu'on observe souvent
Sans instructions, l'agent ajoute souvent le calcul dans `Calculer()`, dans le code-behind, avec `DateTime.Today`, et
sans test. Il ne lance pas toujours la compilation.

Avec un bon fichier, le calcul passe dans `TableauDeBordViewModel`, la date vient d'`IHorloge`, et un test vérifie qu'au
1er décembre 2026 (`FabriqueDonnees.Moment`), il reste 48 jours avant le 18 janvier 2027.

Vos résultats seront différents : chaque génération est un tirage. C'est pour ça qu'on compare à plusieurs.
:::

::: warning Une instruction n'est pas une garantie
Le fichier augmente les chances que l'agent respecte une règle ; il ne l'y oblige pas. Une règle qui compte vraiment se
vérifie : par un test, par le pipeline, par votre relecture.
:::

::: tip Un fichier vivant
Quand l'agent répète une erreur, ajoutez une ligne au fichier. Quand une ligne ne sert plus, retirez-la. Le fichier se
relit et se commite comme du code.
:::

### Gérer la conversation

Le fichier d'instructions règle ce qui est **toujours** vrai. Le reste du contexte, c'est vous qui le gérez, à chaque
tâche.

- **Une conversation, une tâche.** Une tâche finie et commitée : nouvelle conversation (`Ctrl+N` dans le chat, ou
  `/clear`).
- **Surveillez le remplissage.** L'indicateur de contexte, dans la zone de saisie du chat, montre la part de la fenêtre
  utilisée ; survolez-le pour le détail. Au-delà d'environ 40 %, vous approchez de la dumb zone.
- **Compacter.** `/compact` remplace la conversation par un résumé. Copilot le fait aussi de lui-même quand la fenêtre
  est pleine. Un résumé perd des détails : pour une tâche qui a mal tourné, un résumé **que vous relisez**, collé dans
  une conversation neuve, est plus sûr.
- **Les bons fichiers, pas tous les fichiers.** Tapez `#` pour joindre un fichier précis plutôt que de laisser l'agent
  chercher dans toute la solution.

<QuizRapide titre="Continuer ou repartir ?" :questions="continuerOuRepartir" />

### La documentation à jour

Le modèle a appris jusqu'à une date limite. Ce qui est sorti après (une nouvelle version de .NET ou d'EF Core, une API
qui a changé), il ne le connaît pas, ou mal, et il comble avec du plausible. Quand une tâche touche une API récente,
**donnez-lui la documentation** : collez l'adresse de la page dans votre demande et demandez-lui de la lire avant de
coder.

## 3. Explorer, planifier, coder, vérifier

```mermaid
flowchart LR
  A[Explorer le code] --> B[Planifier]
  B --> C[Coder]
  C --> D{Compilation et tests au vert ?}
  D -- Non --> C
  D -- Oui --> E[Relire le diff et commiter]
```

| Étape | Ce que fait l'agent | Ce que vous faites |
|---|---|---|
| **Explorer** | Lit le code qui concerne la tâche, sans rien modifier. | Vous vérifiez qu'il a trouvé les bons fichiers. |
| **Planifier** | Propose les étapes, les fichiers touchés et les tests. | Vous **relisez et corrigez le plan**. |
| **Coder** | Applique le plan. | Vous approuvez les commandes qu'il veut lancer. |
| **Vérifier** | Compile, exécute les tests, corrige. | Vous relisez le diff et lancez l'application. |

Pourquoi planifier ? Le plan montre ce que l'agent **a compris**. Une mauvaise compréhension se corrige en dix secondes
dans un plan de dix lignes, et beaucoup moins facilement dans 200 lignes de code.

### Le mode Plan

Dans le chat, choisissez **Plan** dans la liste des modes, ou commencez votre demande par `/plan`. L'agent explore le
code et propose un plan, **sans modifier aucun fichier**. Vous pouvez en discuter et lui faire corriger une étape.

Quand le plan vous convient :

- pour une petite tâche, passez en mode **Agent** dans la même conversation et demandez-lui de l'appliquer ;
- pour une tâche plus longue, faites-le enregistrer dans un fichier (par exemple `plans/offres-compatibles.md`), puis
  ouvrez une **nouvelle conversation** en mode Agent qui part de ce fichier. Le contexte est propre, et le plan reste
  dans le dépôt.

Pas besoin de plan quand vous pouvez décrire le diff en une phrase : « renomme cette propriété », « ajoute ce cas au
test ».

**Exercice : relire un plan (5 min)**

Un agent a produit ce plan pour la demande de Geneviève : « quand je choisis un étudiant, j'aimerais voir tout de suite
les offres qui lui conviennent ». Trouvez au moins quatre problèmes.

```markdown
Plan : afficher les offres qui conviennent à l'étudiant choisi

1. Installer le paquet CommunityToolkit.Mvvm pour simplifier les propriétés observables.
2. Dans JumelageViewModel, ajouter une propriété OffresCompatibles, calculée avec LINQ : les offres dont le profil
   correspond à celui de l'étudiant et dont la moyenne minimale est inférieure à la sienne.
3. Dans JumelageView.xaml, lier la liste des offres à OffresCompatibles.
4. Adapter le test Constructeur_ChargeLesEtudiantsSansStageEtLesOffres pour qu'il utilise OffresCompatibles.
5. Compiler et lancer l'application pour vérifier.
```

::: details Réponse
1. **Nouveau paquet** : contraire aux conventions du cours. Votre `AGENTS.md` aurait dû l'empêcher.
2. **Règle d'affaires recodée dans le ViewModel** : elle existe déjà dans `VerificateurCompatibilite`. La copie oublie
   le permis et l'anglais, et « inférieure » reproduit le bogue de la séance 1 (une moyenne égale au minimum doit être
   acceptée).
3. **Offres comblées oubliées** : une offre sans place restante ne convient à personne.
4. **Un test existant modifié**, et aucun nouveau test, alors que c'est un nouveau comportement.
5. **Aucun `dotnet test`** à la fin.
6. **Cas non prévus** : que montre la liste quand aucun étudiant n'est choisi ? Quand aucune offre ne convient ?
:::

## 4. La boucle de vérification

### Un critère que l'agent peut vérifier lui-même

C'est le levier le plus puissant de la séance. Sans critère, l'agent s'arrête quand le code « a l'air bon ». Avec un
critère qu'il peut vérifier lui-même, il boucle : il compile, lit l'erreur, corrige, exécute les tests, corrige encore,
jusqu'au vert.

| Vérification | Ce qu'elle attrape | L'agent peut-il la faire seul ? |
|---|---|---|
| `dotnet build` | Méthodes inventées, types incompatibles, oublis. | Oui |
| `dotnet test` | Comportement différent de ce que décrivent les tests. | Oui |
| Lancer l'application | Vue mal liée, erreur de binding, écran incohérent. | **Non** : c'est vous. |
| Relire le diff | Fichiers touchés sans raison, test affaibli, dette ajoutée. | **Non** : c'est vous. |

Ce que l'agent ne voit pas, apportez-le-lui : une **capture d'écran** glissée dans le chat, ou les erreurs de binding
de la **console de débogage** (lignes `System.Windows.Data Error`) copiées dans votre demande.

### TDD avec un agent

```mermaid
flowchart LR
  R[Rouge : écrire les tests, les voir échouer] --> V[Vert : le code minimal pour les faire passer]
  V --> F[Refactoriser, les tests restent verts]
  F --> R
```

Le TDD convient particulièrement bien aux agents :

- Les tests écrits **avant** décrivent ce que le code **doit** faire. Écrits **après**, par le même agent, ils
  décrivent ce que le code **fait**, erreurs comprises.
- Les tests deviennent le critère de réussite de l'agent : « fais passer ces tests » est une demande vérifiable.

Trois règles :

1. **Rouge : les tests seulement.** Demandez les tests, et seulement les tests, puis **arrêtez-vous** pour les relire.
2. **Rouge pour la bonne raison.** En C#, un test qui utilise une propriété qui n'existe pas encore ne compile pas :
   c'est rouge, mais ça ne prouve rien. Faites ajouter la propriété vide, puis vérifiez que les tests échouent sur une
   **assertion**.
3. **Vert sans toucher aux tests.** Interdisez-le dans la demande, et vérifiez-le après :

   ```powershell
   git diff HEAD -- Jumelo.Tests
   ```

   Si les tests rouges ont été commités, cette commande ne doit rien afficher.

::: warning Approuver une commande, c'est la signer
L'agent vous demande la permission avant de lancer une commande dans le terminal. Lisez-la avant d'accepter. Le bouton
qui annule ses modifications de fichiers ne défait pas ce qu'une commande a fait. Votre vrai filet de sécurité reste
Git : un commit avant chaque étape.
:::

## 5. Activité : les offres qui conviennent, en TDD

> « Quand je choisis un étudiant, j'aimerais voir tout de suite les offres qui lui conviennent au lieu de les essayer une
> par une. »
>
> — Geneviève Lavoie, coordonnatrice des stages

Une offre **convient** à un étudiant quand il est compatible (profil, moyenne, permis, anglais) et qu'il reste au moins
une place.

### Étape 1 : préparer (5 min)

Votre `AGENTS.md` est commité sur `main`. Créez la branche de la fonctionnalité :

```powershell
git switch main
git switch -c offres-qui-conviennent
```

### Étape 2 : explorer et planifier (15 min)

Nouvelle conversation, mode **Plan**. Rédigez une demande avec les quatre éléments de la séance 1. Votre `AGENTS.md`
donne déjà les conventions : concentrez-vous sur l'objectif et les critères propres à cette tâche.

Relisez le plan avec cette grille avant d'aller plus loin :

- La règle « convient » réutilise-t-elle `VerificateurCompatibilite` ? Est-elle dans le **modèle**, pas dans le
  ViewModel ?
- Les offres comblées sont-elles exclues ?
- Le plan dit-il ce qu'on voit quand aucun étudiant n'est choisi, et quand aucune offre ne convient ?
- **Filtrer** la liste ou **mettre en évidence** les offres qui conviennent ? C'est une décision pour la cliente : le
  plan doit la nommer, et vous, la trancher.
- Le plan prévoit-il les tests **avant** le code ? Sont-ils nommés ?

Faites corriger le plan, puis enregistrez-le dans `plans/offres-qui-conviennent.md` et commitez-le.

### Étape 3 : rouge (15 min)

Nouvelle conversation, mode **Agent**. Joignez le plan avec `#` et demandez **seulement les tests**, plus le minimum
pour qu'ils compilent (une propriété vide, une méthode qui lance `NotImplementedException`). Demandez-lui de s'arrêter
ensuite.

- Relisez chaque test. Décrit-il un comportement que Geneviève reconnaîtrait ?
- Lancez `dotnet test`. Les nouveaux tests échouent-ils **sur une assertion** ?
- Commitez : `Tests de « offres qui conviennent » (rouges)`.

### Étape 4 : vert (15 min)

Même conversation : demandez le code qui fait passer les tests, **sans modifier aucun test**, et de terminer par
`dotnet build` et `dotnet test`. Quand il annonce que c'est fini :

```powershell
git diff HEAD -- Jumelo.Tests
dotnet test
```

La première commande ne doit rien afficher, la deuxième doit être entièrement verte. Commitez.

### Étape 5 : vérifier à l'écran (10 min)

Lancez l'application (`F5`), ouvrez l'écran Jumelage et vérifiez ces trois cas :

| Étudiant | Ce que vous devez voir |
|---|---|
| Léa Morin | L'offre de Logiciels Boréal, et pas celle de Studio Bleu Fleuve (comblée). |
| Amina Diallo | Deux offres : Logiciels Boréal et Assurances Cap-Diamant. |
| Thomas Gagnon | Aucune offre. Que dit l'écran ? Geneviève comprendra-t-elle pourquoi ? |

Jumelez ensuite Amina à une offre : la liste se met-elle à jour pour l'étudiant suivant ? Si quelque chose cloche,
décrivez-le à l'agent avec une capture d'écran, ajoutez d'abord un test qui reproduit le problème si c'est possible,
et recommencez la boucle.

::: tip Léa ne voit aucune offre ?
Vérifiez que la correction du test rouge de la séance 1 est bien sur `main` : sans elle, une moyenne égale au minimum
est refusée.
:::

### Étape 6 : pull request (10 min)

Poussez la branche et ouvrez une pull request vers `main` dans votre dépôt. Remplissez la section « Utilisation de
l'IA » du gabarit : requête déterminante, ce que vous avez rejeté dans le plan, erreur de l'IA détectée. Vérifiez que le
pipeline est vert.

À terminer avant la séance 3.

## 6. Bilan

<QuizRapide titre="Bilan de la séance" :questions="bilan" />

## Notions à retenir

- La qualité du résultat dépend surtout de **ce que l'agent voit**, plus que de la tournure de la demande.
- L'agent imite le code qu'il lit, dette comprise. Ce qui ne se devine pas en lisant le code va dans le fichier
  d'instructions : conventions, interdits, commandes pour vérifier.
- Une instruction augmente les chances, elle ne garantit rien : les règles importantes se vérifient.
- Le contexte est une ressource limitée : une conversation par tâche, et un résumé relu quand il faut repartir.
- Planifier avant de coder, c'est corriger un malentendu quand il ne coûte encore que quelques lignes.
- Le levier le plus puissant : un critère de réussite que l'agent peut vérifier lui-même. En TDD, ce sont les tests,
  écrits avant le code et vus en rouge.
- Ce que l'agent ne peut pas observer (une vue WPF, une erreur de binding), c'est à vous de le vérifier.
