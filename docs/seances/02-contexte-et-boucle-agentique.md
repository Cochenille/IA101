---
outline: [2, 3]
---

<script setup>
const garderOuRetirer = [
  {
    question: "Cette ligne a-t-elle sa place dans le fichier d'instructions de Jumelo ?",
    code: "Tu es un développeur C# senior, rigoureux et méticuleux.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 2,
    explication: "Le rôle ne dit rien de votre projet. Ce qui change le résultat, c'est ce que l'agent voit et ce qu'il peut vérifier, pas le personnage qu'on lui attribue. Si vous voulez de la rigueur, donnez-lui une commande à lancer.",
  },
  {
    question: "Et celle-ci ?",
    code: "Ne modifie jamais un test existant.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 1,
    explication: "L'intention est bonne, la règle est fausse : un test doit parfois changer, quand l'exigence change. Écrite comme ça, elle finira par vous gêner. Dites plutôt : « Ne modifie pas un test pour le faire passer. Si tu crois qu'un test est faux, arrête-toi et explique pourquoi. »",
  },
  {
    question: "Et celle-ci ?",
    code: "Ce projet utilise .NET 10, C# 13 et Entity Framework Core.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 2,
    explication: "C'est écrit dans le .csproj et dans global.json, que l'agent lit en deux secondes. Une ligne qui répète ce que le code dit déjà coûte des tokens à chaque requête sans rien changer à son comportement.",
  },
  {
    question: "Et celle-ci ?",
    code: "Assure-toi que le code compile et que les tests passent avant de dire que tu as terminé.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 1,
    explication: "La bonne idée, mais rien à exécuter : « assure-toi » n'est pas une commande. Donnez les commandes exactes et le seuil de réussite : « Avant de dire que tu as terminé, lance dotnet build puis dotnet test. Les deux doivent réussir, sans avertissement. »",
  },
  {
    question: "Et celle-ci ?",
    code: "Le tableau de bord contient du code-behind hérité. Ne l'imite pas. Ne le réécris pas non plus sans qu'on te le demande.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "Deux phrases, deux dérapages évités : l'imitation de la dette qu'il a sous les yeux, et le grand ménage de 40 fichiers que personne n'a demandé. Ni l'un ni l'autre ne se devine en lisant le code.",
  },
  {
    question: "Et la dernière ?",
    code: "Pour connaître la date du jour, utilise IHorloge. N'utilise jamais DateTime.Now ni DateTime.Today.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "Courte, précise, propre au projet, et elle rend le code testable. L'agent ne la devinera pas : dans tout le code qu'il a lu, DateTime.Now est la suite la plus probable.",
  },
];

const bilan = [
  {
    question: "Votre AGENTS.md dit « utilise IHorloge, jamais DateTime.Now ». Trois tâches plus tard, l'agent écrit DateTime.Now. Que concluez-vous ?",
    choix: [
      "Copilot ne lit le fichier d'instructions qu'à la première requête de la conversation.",
      "Une instruction change les probabilités sans rien garantir : une règle qui compte se vérifie autrement, par un test ou par le pipeline.",
      "La règle est mal placée : ce genre de consigne doit être répétée dans chaque prompt.",
      "La fenêtre de contexte est pleine.",
    ],
    bonne: 1,
    explication: "Le fichier est bien renvoyé à chaque requête. Il augmente les chances, il ne contraint pas. Ce qui contraint, c'est un test qui échoue ou une relecture.",
  },
  {
    question: "Dans un dossier où toutes les classes existantes sont nommées en anglais, l'agent nomme sa nouvelle classe en anglais, alors que votre AGENTS.md demande des noms en français. Pourquoi ?",
    choix: [
      "Le modèle comprend mal le français.",
      "Le fichier d'instructions ne s'applique pas aux fichiers nouvellement créés.",
      "Le code qu'il vient de lire fait aussi partie du contexte, et il pèse lourd : la suite la plus probable ressemble à ce qui l'entoure.",
      "Les instructions ne valent que pour la première réponse de la conversation.",
    ],
    bonne: 2,
    explication: "Une règle écrite se bat contre tout le code que l'agent a sous les yeux. D'où l'intérêt de nommer explicitement ce qui ne doit pas être imité.",
  },
  {
    question: "Après 40 minutes d'exploration, l'agent produit un plan de trois écrans que vous avez corrigé et validé. Comment passer au code ?",
    choix: [
      "Continuer dans la même conversation : l'agent a toute la discussion en tête.",
      "Enregistrer le plan dans un fichier du dépôt, puis ouvrir une conversation neuve en mode Agent qui part de ce fichier.",
      "Coller le plan dans AGENTS.md le temps de la tâche.",
      "Demander une étape à la fois, dans une conversation neuve par étape.",
    ],
    bonne: 1,
    explication: "Pour une petite tâche, continuer est très bien. Après 40 minutes d'exploration, la conversation est surtout pleine d'impasses : le plan est la seule partie qui vaut la peine d'être gardée. AGENTS.md serait renvoyé à chaque requête, même une fois la tâche finie ; et une conversation par étape fait perdre à l'agent ce qu'il vient de faire.",
  },
  {
    question: "L'agent a écrit les tests. Vous lancez dotnet test : la compilation échoue, OffresQuiConviennent n'existe pas. Qu'est-ce que ça prouve ?",
    choix: [
      "Que les tests sont rouges : on peut demander le code.",
      "Que les tests sont mal écrits et qu'il faut les refaire.",
      "Rien sur les tests : ils n'ont jamais été exécutés. Faites ajouter la propriété vide, puis vérifiez qu'ils échouent sur un Assert.",
      "Qu'il manque une directive using.",
    ],
    bonne: 2,
    explication: "Rouge pour cause de compilation, c'est gratuit : n'importe quel nom inventé donne le même résultat. Un test ne prouve qu'il teste quelque chose qu'après avoir échoué sur son Assert.",
  },
  {
    question: "Les tests du ViewModel sont verts, mais à l'écran la liste reste vide. Par où commencer ?",
    choix: [
      "Regarder la fenêtre de sortie du débogueur : une erreur de binding n'échoue ni à la compilation ni aux tests.",
      "Demander à l'agent de réécrire le ViewModel.",
      "Relancer dotnet test en vidant le cache de compilation.",
      "Ajouter un test d'interface graphique.",
    ],
    bonne: 0,
    explication: "Les lignes System.Windows.Data Error disent exactement quelle propriété WPF n'a pas trouvée. C'est de l'information que l'agent ne peut pas obtenir seul : copiez-la dans votre prompt.",
  },
];
</script>

# Séance 2 — Contexte et boucle agentique

**Jeudi 3 décembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- faire travailler un agent selon la séquence **explorer → planifier → coder → vérifier**, et **relire un plan**
  avant de le laisser coder ;
- donner à un agent le **bon contexte** : un fichier d'instructions pour le projet, les bons fichiers pour la tâche,
  la documentation à jour ;
- gérer une conversation : la compacter, la résumer, ou **repartir à neuf** ;
- donner à l'agent **un moyen de vérifier son propre travail** (compilation, tests) et travailler en **TDD** avec lui.

## 1. Explorer, planifier, coder, vérifier

Un agent lâché sur une demande d'une ligne commence à écrire du code après avoir lu deux fichiers. La séquence
ci-dessous intercale une étape où vous pouvez encore corriger le tir sans rien jeter.

```mermaid
flowchart LR
  A[Explorer] --> B[Planifier]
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

Le plan est la seule chose qui montre ce que l'agent **a compris** avant qu'il n'ait rien écrit. Un malentendu se
corrige en dix secondes dans un plan de dix lignes ; beaucoup moins facilement dans 200 lignes de code déjà écrites.

### Le mode Plan

Dans le chat, choisissez **Plan** dans la liste des modes, ou commencez votre prompt par `/plan`. L'agent explore le
code et propose un plan, **sans modifier aucun fichier**. Vous pouvez en discuter et lui faire corriger une étape.

Quand le plan vous convient :

- pour une petite tâche, passez en mode **Agent** dans la même conversation et demandez-lui de l'appliquer ;
- pour une tâche plus longue, faites-le enregistrer dans un fichier (par exemple `plans/offres-qui-conviennent.md`),
  puis ouvrez une **nouvelle conversation** en mode Agent qui part de ce fichier. Le contexte est propre, et le plan
  reste dans le dépôt, relisable et commité.

Pas besoin de plan quand vous pouvez décrire le diff en une phrase : « renomme cette propriété », « ajoute ce cas au
test ».

::: tip À partir de maintenant
Tout le reste de la séance se fait en mode Plan avant de coder. Une seule exception : l'expérience de la partie 2,
où l'on veut justement voir ce que fait un agent qu'on n'encadre pas.
:::

### Exercice : relire un plan (15 min, en équipes de deux)

Geneviève a demandé ceci :

> « Sur le tableau de bord, j'aimerais voir les offres où il n'y a encore personne. C'est celles-là que je dois
> relancer. »
>
> — Geneviève Lavoie, coordonnatrice des stages

Un agent en mode Plan a produit le plan ci-dessous. Il est plausible : tout y est à une place défendable, rien n'est
absurde, et le résultat compilerait. Il contient pourtant **six problèmes**.

```markdown
Plan : afficher sur le tableau de bord les offres où il n'y a encore personne

1. Dans TableauDeBordViewModel, ajouter une propriété OffresSansStagiaire.
2. La remplir dans le constructeur, en LINQ : les offres dont la liste de jumelages est vide.
3. Dans TableauDeBordView.xaml, ajouter sous les trois compteurs une liste liée à OffresSansStagiaire.
4. Y afficher le nom de l'entreprise, le titre de l'offre, et le nombre de jours qui restent avant le début des
   stages, calculé avec DateTime.Today.
5. Adapter le test TableauDeBord_CompteLesOffresAvecPlacesLibres pour qu'il vérifie aussi la nouvelle liste.
6. Compiler et lancer l'application pour vérifier que la liste s'affiche.
```

1. Chacun de votre côté (5 min) : notez les problèmes que vous voyez, ligne par ligne.
2. À deux (5 min) : comparez vos listes. Pour chaque problème, dites s'il vient de **ce que l'agent ne pouvait pas
   savoir** ou de **ce qu'il aurait dû voir dans le code**.
3. Ensemble (5 min) : écrivez le message que vous renverriez à l'agent pour faire corriger le plan. Trois ou quatre
   phrases, pas plus. Comparez-le ensuite avec la réponse ci-dessous.

::: details Les six problèmes
1. **Les jumelages annulés.** Un jumelage annulé reste dans l'historique. « La liste de jumelages est vide » n'est
   donc pas « il n'y a personne » : une offre dont l'unique jumelage a été annulé n'apparaîtra jamais dans la liste,
   et c'est précisément celle que Geneviève doit relancer. Le problème le plus coûteux, et le seul qui ne se voit
   pas à l'écran.
2. **Une règle d'affaires dans le ViewModel.** « Cette offre n'a personne » est une règle sur l'offre : sa place est
   dans le modèle, à côté de `ReglesJumelage`, où elle se teste sans WPF et où le prochain écran la retrouvera.
3. **Remplie dans le constructeur.** La liste ne bougera plus. Après un jumelage ou une annulation, le tableau de
   bord affichera encore l'état du démarrage. Le plan ne dit nulle part quand la liste est recalculée.
4. **`DateTime.Today`.** Le projet a `IHorloge` justement pour que ce genre de calcul soit testable. L'agent ne
   pouvait pas le deviner : rien dans le dépôt ne le lui dit. Retenez cet exemple, c'est le sujet de la partie 2.
5. **Un test existant modifié, aucun test ajouté.** Le nouveau comportement mérite ses propres tests ; le test des
   places libres n'a pas à grossir pour l'accueillir. Et à l'étape 6, l'agent compile et lance l'application, mais
   **n'exécute jamais `dotnet test`**.
6. **La demande n'est pas tranchée.** Le tableau de bord compte déjà les offres qui ont des places libres. Une offre
   de trois places dont une seule est prise : Geneviève veut-elle la voir ? Le plan devait poser la question au lieu
   de choisir en silence. Et que montre l'écran quand toutes les offres ont au moins un stagiaire ?
:::

Ce que l'exercice montre : trois de ces six problèmes viennent de choses que l'agent **ne pouvait pas deviner** en
lisant le code. Les lui redire dans chaque prompt n'est pas tenable. C'est le sujet de la partie suivante.

## 2. Ce que l'agent voit

### Expérience, partie 1 : sans instructions (10 min)

Vous allez faire deux fois le même prompt, avant et après avoir écrit un fichier d'instructions, puis comparer.

1. Dans le terminal de VS Code, à la racine du dépôt, créez une branche pour l'essai :

   ```powershell
   git switch -c essai-sans-instructions
   ```

2. Ouvrez le chat de Copilot (`Ctrl+Alt+I`), choisissez le mode **Agent** — pas Plan : c'est l'exception annoncée
   plus haut — et commencez une **nouvelle conversation**. Envoyez exactement ce prompt, volontairement court :

   > Ajoute au tableau de bord le nombre de jours qui restent avant le début des stages.

3. Laissez l'agent finir. Acceptez ses modifications, puis faites un commit et revenez sur `main` :

   ```powershell
   git add -A
   git commit -m "Essai sans instructions"
   git switch main
   ```

4. Dans un fichier `comparaison.md` à la racine du dépôt, copiez ce gabarit et remplissez la section « Sans
   instructions ». Les deux autres sections viendront plus tard.

```markdown
# Comparaison — séance 2

## Sans instructions

- Où est le calcul des jours restants (XAML, code-behind, ViewModel, modèle) :
- Comment la date du jour est obtenue :
- Test ajouté (lequel) :
- L'agent a lancé dotnet build ? dotnet test ? :
- Paquets ajoutés :
- Nombre de fichiers modifiés :

## Avec instructions

- Où est le calcul des jours restants (XAML, code-behind, ViewModel, modèle) :
- Comment la date du jour est obtenue :
- Test ajouté (lequel) :
- L'agent a lancé dotnet build ? dotnet test ? :
- Paquets ajoutés :
- Nombre de fichiers modifiés :

## Ce que je retiens

- La ligne de mon AGENTS.md qui a eu le plus d'effet :
- Une règle que l'agent n'a pas respectée :
```

`git show --stat essai-sans-instructions` liste les fichiers modifiés par l'essai.

### Ce que l'agent reçoit à chaque requête

Le modèle n'a aucune mémoire : à chaque requête, l'outil réassemble un contexte complet et le lui envoie. Dans
Copilot, ce contexte contient, dans l'ordre :

| Couche | D'où elle vient |
|---|---|
| Consignes de l'outil | Copilot : comment utiliser ses outils, comment répondre. |
| **Fichier d'instructions** | `AGENTS.md` ou `.github/copilot-instructions.md`, envoyé **à chaque requête**. |
| Votre prompt et la conversation | Ce que vous avez écrit, ce que l'agent a répondu. |
| Fichiers joints | Ce que vous avez ajouté avec `#` ou le bouton **Add Context**. |
| Résultats des outils | Les fichiers que l'agent a lus, ses recherches, la sortie des commandes. |

Regardez la dernière ligne. Pour ajouter le compteur, l'agent a probablement lu `TableauDeBordView.xaml.cs`, où
l'équipe précédente a mis tous les calculs dans le code-behind. **Le code qu'il lit devient une partie du contexte**,
et la suite la plus probable ressemble à ce qui l'entoure, dette comprise. Si rien ne dit que ce code est à éviter,
l'agent l'imite.

Vous ne contrôlez ni la première couche ni la dernière. Les deux du milieu sont à vous.

### Le fichier d'instructions

Un fichier d'instructions contient ce qui vaut pour **tous** les prompts du projet. Vous le connaissez déjà : le TP3
avait un `AGENTS.md`. Jumelo n'en a pas : vous allez l'écrire.

| Fichier | Quand il est envoyé | À quoi il sert |
|---|---|---|
| `AGENTS.md`, à la racine | À chaque requête. | Les règles du projet. Format ouvert, lu aussi par d'autres agents que Copilot. |
| `.github/copilot-instructions.md` | À chaque requête. | Même rôle, propre à Copilot. Choisissez l'un **ou** l'autre. |
| `.github/instructions/*.instructions.md` | Quand l'agent travaille sur un fichier qui correspond au motif `applyTo`. | Des règles pour un type de fichier : les tests, les vues XAML. |

Ce qu'on y met : **ce que l'agent ne peut pas deviner en lisant le code**.

- Les **commandes** pour compiler et tester, et ce qui compte comme réussite.
- Les **conventions** qui ne sont pas les plus courantes : nos classes MVVM maison plutôt que CommunityToolkit,
  `IHorloge` plutôt que `DateTime.Now`.
- Les **interdits** : pas de code-behind, pas de nouveau paquet sans le demander, ne pas modifier un test pour le
  faire passer.
- Ce qui ne doit **pas** être imité : le code-behind du tableau de bord est de la dette.
- Les **règles d'affaires** qui se perdent facilement : un jumelage annulé reste dans l'historique, la moyenne
  minimale est un minimum inclusif.

Ce qu'on n'y met pas : ce que l'agent trouve seul, les généralités, et surtout **aucun secret** — le fichier part
chez le fournisseur du modèle à chaque requête, et il est commité dans le dépôt. Chaque ligne coûte des tokens à
**chaque** requête : visez une page, pas plus.

::: info Diviser les instructions en plusieurs fichiers
Pour Jumelo, un seul `AGENTS.md` suffit. Dans un plus gros projet, certaines règles ne servent que dans une partie du
dépôt : les règles des tests sont inutiles quand l'agent modifie une vue XAML, et pourtant elles sont envoyées à
chaque requête. On peut alors les sortir d'`AGENTS.md` :

- un fichier `.github/instructions/tests.instructions.md` dont l'en-tête `applyTo: "Jumelo.Tests/**/*.cs"` dit à
  Copilot de ne l'ajouter que quand l'agent travaille sur les tests. Ce format est propre à Copilot ;
- un autre `AGENTS.md`, placé dans le dossier `Jumelo.Tests/`, que l'agent lit quand il travaille dans ce dossier. Ce
  format est ouvert, mais tous les outils ne lisent pas encore les fichiers imbriqués.

Dans les deux cas, l'idée est la même : **le contexte d'une règle est la partie du code où elle s'applique**.
:::

### Exercice : garder, reformuler ou retirer ? (10 min)

Six lignes tirées de vrais fichiers d'instructions. Pour chacune : la garder telle quelle, la reformuler, ou la
retirer ? Le critère, et le seul : **est-ce que cette ligne change ce que l'agent va faire ?**

<QuizRapide titre="Garder, reformuler ou retirer ?" :questions="garderOuRetirer" />

Reprenez maintenant les lignes que vous avez classées **« Reformuler »** et écrivez votre version, telle que vous la
mettriez dans votre `AGENTS.md`. Échangez avec votre voisin : vos deux versions donnent-elles le même ordre à
l'agent ? La plus courte est-elle aussi la plus claire ?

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

- xUnit et Moq. Un fichier de tests par classe, dans le même dossier que dans le projet.
- Nom des tests : Methode_Situation_ResultatAttendu.
- …

## Interdits

- …

## Avant de terminer

- …
```

2. Faites un commit de `AGENTS.md` sur `main`, puis créez une seconde branche d'essai :

   ```powershell
   git add AGENTS.md
   git commit -m "Ajouter les instructions pour les agents"
   git switch -c essai-avec-instructions
   ```

3. **Nouvelle conversation**, mode Agent, **exactement le même prompt**. Quand l'agent a fini, dépliez la liste des
   **références** de sa réponse : votre `AGENTS.md` doit y apparaître. Commitez, revenez sur `main`, puis remplissez
   la section « Avec instructions » de `comparaison.md`.

4. Comparez avec votre voisin, puis remplissez la section « Ce que je retiens » : la ligne de votre `AGENTS.md` qui a
   eu **le plus d'effet**, et une règle que l'agent n'a **pas** respectée.

::: details Ce qu'on observe souvent
Sans instructions, l'agent ajoute souvent le calcul dans `Calculer()`, dans le code-behind, avec `DateTime.Today`, et
sans test. Il ne lance pas toujours la compilation.

Avec un bon fichier, le calcul passe dans `TableauDeBordViewModel`, la date vient d'`IHorloge`, et un test vérifie
qu'au 1er décembre 2026 (`FabriqueDonnees.Moment`), il reste 48 jours avant le 18 janvier 2027.

Vos résultats seront différents : chaque génération est un tirage. C'est pour ça qu'on compare à plusieurs.
:::

::: warning Une instruction n'est pas une garantie
Le fichier augmente les chances que l'agent respecte une règle ; il ne l'y oblige pas. Une règle qui compte vraiment
se vérifie : par un test, par le pipeline, par votre relecture.
:::

::: tip Un fichier vivant
Quand l'agent répète une erreur, ajoutez une ligne au fichier. Quand une ligne ne sert plus, retirez-la. Le fichier
se relit et se commite comme du code.
:::

### Gérer la conversation

Le fichier d'instructions règle ce qui est **toujours** vrai. Le reste du contexte, c'est vous qui le gérez, à chaque
tâche. La séance 1 a dit **pourquoi** il faut le surveiller ; voici **comment**, dans Copilot.

| Geste | Comment | Quand |
|---|---|---|
| Repartir à neuf | `Ctrl+N` dans le chat, ou `/clear`. | Dès qu'une tâche est finie et commitée. |
| Voir le remplissage | L'indicateur dans la zone de saisie, quand il est affiché : survolez-le ou cliquez dessus. | Avant de lancer une longue étape. |
| Compacter | `/compact` remplace la conversation par un résumé. Copilot le fait aussi de lui-même quand la fenêtre se remplit. | Quand la tâche est longue mais pas finie. |
| Repartir avec un résumé | Faites résumer ce qui est acquis et ce qui reste, **relisez le résumé**, collez-le dans une conversation neuve. | Quand la tâche a mal tourné. |
| Joindre un fichier précis | `#` dans la zone de saisie, ou le bouton **Add Context**. | Quand vous savez déjà où ça se passe. |

::: warning Un résumé n'est pas la conversation
`/compact` perd des détails, et vous ne choisissez pas lesquels. Quand une tâche a mal tourné, le résumé automatique
garde souvent les impasses et oublie la décision qui comptait. Un résumé que **vous** relisez vaut mieux.
:::

### La documentation à jour

Le modèle a appris jusqu'à une date limite. Ce qui est sorti après (une nouvelle version de .NET ou d'EF Core, une
API qui a changé), il ne le connaît pas, ou mal, et il comble avec du plausible. Quand une tâche touche une API
récente, **donnez-lui la documentation** : collez l'adresse de la page dans votre prompt et demandez-lui de la lire
avant de coder.

## 3. Donner à l'agent un critère qu'il peut vérifier

C'est le levier le plus puissant de la séance. Sans critère, l'agent s'arrête quand le code « a l'air bon ». Avec un
critère qu'il peut vérifier lui-même, il boucle : il compile, lit l'erreur, corrige, exécute les tests, corrige
encore, jusqu'au vert.

| Vérification | Ce qu'elle attrape | L'agent peut-il la faire seul ? |
|---|---|---|
| `dotnet build` | Méthodes inventées, types incompatibles, oublis. | Oui |
| `dotnet test` | Comportement différent de ce que décrivent les tests. | Oui |
| Lancer l'application | Vue mal liée, erreur de binding, écran incohérent. | **Non** : c'est vous. |
| Relire le diff | Fichiers touchés sans raison, test affaibli, dette ajoutée. | **Non** : c'est vous. |

Ce que l'agent ne voit pas, apportez-le-lui : une **capture d'écran** glissée dans le chat, ou les erreurs de binding
de la **console de débogage** (lignes `System.Windows.Data Error`) copiées dans votre prompt.

::: warning Approuver une commande, c'est la signer
L'agent demande la permission avant de lancer une commande dans le terminal. Lisez-la avant d'accepter : le bouton
qui annule ses modifications de fichiers ne défait pas ce qu'une commande a déjà fait.
:::

### TDD avec un agent

```mermaid
flowchart LR
  R[Les tests<br/>Les voir échouer] --> V[Le code<br/>Le minimum pour passer]
  V --> F[Refactoriser<br/>Les tests passent]
  F --> R
```

Le TDD convient particulièrement bien aux agents :

- Les tests écrits **avant** décrivent ce que le code **doit** faire. Écrits **après**, par le même agent, ils
  décrivent ce que le code **fait**, erreurs comprises.
- Les tests deviennent le critère de réussite de l'agent : « fais passer ces tests » est un prompt vérifiable.

Trois règles :

1. **D'abord les tests, rien d'autre.** Demandez les tests, et seulement les tests, puis **arrêtez-vous** pour les
   relire.
2. **Vérifier qu'ils échouent sur un `Assert`.** En C#, un test qui utilise une propriété qui n'existe pas encore ne
   compile pas : il échoue, mais ça ne prouve rien. Faites ajouter la propriété vide, puis vérifiez que les tests
   compilent et échouent parce que le résultat attendu n'est pas là.
3. **Ensuite le code, sans toucher aux tests.** Interdisez-le dans le prompt, et vérifiez-le après :

   ```powershell
   git diff HEAD -- Jumelo.Tests
   ```

   Si les tests ont été commités avant le code, cette commande ne doit rien afficher.

## 4. Activité : les offres qui conviennent, en TDD

> « Quand je choisis un étudiant, j'aimerais voir tout de suite les offres qui lui conviennent au lieu de les essayer
> une par une. »
>
> — Geneviève Lavoie, coordonnatrice des stages

Une offre **convient** à un étudiant quand il est compatible (profil, moyenne, permis, anglais) et qu'il reste au
moins une place.

### Étape 1 : préparer (5 min)

Votre `AGENTS.md` est commité sur `main`. Créez la branche de la fonctionnalité :

```powershell
git switch main
git switch -c offres-qui-conviennent
```

### Étape 2 : explorer et planifier (15 min)

Nouvelle conversation, mode **Plan**. Rédigez un prompt avec les quatre éléments de la séance 1. Votre `AGENTS.md`
donne déjà les conventions : concentrez-vous sur l'objectif et les critères propres à cette tâche.

Relisez le plan avec la même méthode qu'à la partie 1 : pour chaque problème, est-ce que l'agent ne pouvait pas le
savoir, ou est-ce qu'il aurait dû le voir ?

- La règle « convient » réutilise-t-elle `VerificateurCompatibilite` ? Est-elle dans le **modèle**, pas dans le
  ViewModel ?
- Les offres comblées sont-elles exclues ? Et les jumelages annulés, qui libèrent une place ?
- Quand la liste est-elle recalculée : au changement d'étudiant, après un jumelage ?
- Le plan dit-il ce qu'on voit quand aucun étudiant n'est choisi, et quand aucune offre ne convient ?
- **Filtrer** la liste ou **mettre en évidence** les offres qui conviennent ? C'est une décision pour la cliente : le
  plan doit la nommer, et vous, la trancher.
- Le plan prévoit-il les tests **avant** le code ? Sont-ils nommés ?

Faites corriger le plan, puis enregistrez-le dans `plans/offres-qui-conviennent.md` et commitez-le.

Chaque problème que vous avez dû corriger à la main est un candidat pour une ligne de plus dans votre `AGENTS.md` :
ajoutez-la tout de suite.

### Étape 3 : d'abord les tests (15 min)

Nouvelle conversation, mode **Agent**. Joignez le plan avec `#` et demandez **seulement les tests**, plus le minimum
pour qu'ils compilent (une propriété ou une méthode qui retourne une liste vide). Demandez-lui de s'arrêter ensuite.

- Relisez chaque test. Décrit-il un comportement que Geneviève reconnaîtrait ?
- Lancez `dotnet test`. Les nouveaux tests échouent-ils **sur un `Assert`** ?
- Commitez : `Tests de « offres qui conviennent » (en échec)`.

### Étape 4 : ensuite le code (15 min)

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
| Léa Morin | « Développement .NET » chez Logiciels Dumont, et pas « Développement Web » chez Agence Web Caron (comblée). |
| Amina Diallo | Deux offres : « Développement .NET » chez Logiciels Dumont et « Soutien applicatif » chez Assurances Lapointe. |
| Thomas Gagnon | Aucune offre. Que dit l'écran ? Geneviève comprendra-t-elle pourquoi ? |

Jumelez ensuite Amina à une offre : la liste se met-elle à jour pour l'étudiant suivant ? Annulez ce jumelage : la
place redevient-elle disponible ? Si quelque chose cloche, ajoutez d'abord un test qui reproduit le problème, puis
décrivez-le à l'agent avec une capture d'écran, et recommencez la boucle.

::: tip Léa ne voit aucune offre ?
Vérifiez que la correction du test rouge de la séance 1 est bien sur `main` : sans elle, une moyenne égale au minimum
est refusée.
:::

### Étape 6 : pull request (10 min)

Poussez la branche et ouvrez une pull request vers `main` dans votre dépôt. Remplissez la section « Utilisation de
l'IA » du gabarit : requête déterminante, ce que vous avez rejeté dans le plan, erreur de l'IA détectée. Vérifiez que
le pipeline est vert.

À terminer avant la séance 3.

## 5. Bilan

<QuizRapide titre="Bilan de la séance" :questions="bilan" />

## Notions à retenir

- Relire un plan de dix lignes coûte dix secondes ; relire 200 lignes de code, beaucoup plus. Le mode Plan est le
  moment le moins cher pour corriger un malentendu.
- La qualité du résultat dépend surtout de **ce que l'agent voit**, plus que de la tournure du prompt.
- L'agent imite le code qu'il lit, dette comprise. Ce qui ne se devine pas en lisant le code va dans le fichier
  d'instructions : conventions, interdits, règles d'affaires, commandes pour vérifier.
- Une ligne d'instructions qui ne change pas le comportement de l'agent coûte des tokens à chaque requête :
  retirez-la.
- Une instruction augmente les chances, elle ne garantit rien : les règles importantes se vérifient.
- Le levier le plus puissant : un critère de réussite que l'agent peut vérifier lui-même. En TDD, ce sont les tests,
  écrits avant le code et vus en échec sur un `Assert`.
- Ce que l'agent ne peut pas observer (une vue WPF, une erreur de binding), c'est à vous de le vérifier.
