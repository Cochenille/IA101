---
outline: [2, 3]
---

<script setup>
const quiDecide = [
  {
    question: "Amina (91 %) et Rosalie (82 %) ont toutes deux mis « Soutien applicatif » chez Assurances Lapointe en premier choix. Il reste une place. Qui décide laquelle l'obtient ?",
    choix: ["La cliente", "L'équipe de développement"],
    bonne: 0,
    explication: "La moyenne ? L'ordre d'inscription ? Un tirage ? C'est une règle d'affaires qui touche des personnes. Si personne ne la tranche, l'agent choisira la moyenne, parce que c'est la suite la plus probable, et il ne vous le dira pas.",
  },
  {
    question: "Faut-il ranger les choix dans une nouvelle table, ou dans trois colonnes de la table des étudiants ?",
    choix: ["La cliente", "L'équipe de développement"],
    bonne: 1,
    explication: "Geneviève ne verra jamais la différence. C'est une décision technique : elle va dans le plan, pas dans la spécification.",
  },
  {
    question: "Un étudiant n'a aucun choix compatible. Faut-il lui proposer quand même une autre offre qui lui convient ?",
    choix: ["La cliente", "L'équipe de développement"],
    bonne: 0,
    explication: "Placer un étudiant dans un stage qu'il n'a pas demandé, c'est une décision sur sa session d'hiver. Elle revient à la cliente.",
  },
  {
    question: "Les choix sont-ils saisis par les étudiants eux-mêmes, dans un portail web, ou par Geneviève, dans Jumelo ?",
    choix: ["La cliente", "L'équipe de développement"],
    bonne: 0,
    explication: "Et la réponse décide de la portée : un portail web pour les étudiants, c'est un tout autre projet. Une bonne spécification l'écrit dans « Hors portée ».",
  },
  {
    question: "Le calcul de la proposition est-il une nouvelle classe, ou une méthode de ServiceJumelage ?",
    choix: ["La cliente", "L'équipe de développement"],
    bonne: 1,
    explication: "Décision technique. La spécification dit ce que la proposition doit donner, pas comment on la calcule.",
  },
  {
    question: "Geneviève peut-elle modifier la proposition avant de la confirmer ?",
    choix: ["La cliente", "L'équipe de développement"],
    bonne: 0,
    explication: "C'est sa façon de travailler qui est en jeu. Et la réponse change beaucoup l'écran à construire.",
  },
];

const critereVerifiable = [
  {
    question: "Ce critère a-t-il sa place dans la spécification ?",
    code: "La proposition de jumelage doit être juste pour tous les étudiants.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 1,
    explication: "Juste selon qui ? Aucun test ne peut le vérifier. Écrivez la règle qui définit « juste » pour Geneviève, puis un scénario qui la montre.",
  },
  {
    question: "Et celui-ci ?",
    code: "Étant donné qu'Amina (91 %) et Rosalie (82 %) ont « Soutien applicatif » en premier choix et qu'il reste une place, quand Geneviève lance la proposition, alors Amina obtient la place et Rosalie reçoit son deuxième choix.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 0,
    explication: "Un état de départ, une action, un résultat observable, avec de vraies données : c'est déjà un test.",
  },
  {
    question: "Et celui-ci ?",
    code: "L'écran de proposition doit être convivial et intuitif.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 1,
    explication: "Tout le monde est d'accord, et personne ne peut le vérifier. Dites ce que Geneviève doit pouvoir faire et voir : « pour chaque étudiant, elle voit l'offre proposée et le rang de ce choix ».",
  },
  {
    question: "Et celui-ci ?",
    code: "La proposition est calculée avec l'algorithme de Gale-Shapley.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 2,
    explication: "C'est un choix d'implémentation : il va dans le plan. La spécification décrit le résultat attendu. Si un autre algorithme donne ce résultat, la cliente n'y voit aucune différence.",
  },
  {
    question: "Et celui-ci ?",
    code: "Un étudiant ne peut pas inscrire deux fois la même offre dans ses choix.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 0,
    explication: "Court, précis, et un test unitaire peut le vérifier.",
  },
  {
    question: "Et le dernier ?",
    code: "Afficher la proposition dans un DataGrid lié à une ObservableCollection.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 2,
    explication: "WPF, DataGrid, ObservableCollection : tout ça est du plan. Une spécification qui nomme des classes est déjà un plan, et elle empêche la cliente de la relire.",
  },
];

const bilan = [
  {
    question: "Pourquoi écrire une spécification avant de demander le code à un agent ?",
    choix: [
      "Parce que l'agent refuse de coder sans spécification.",
      "Pour prendre soi-même les décisions d'affaires : sans spécification, l'agent les prend à votre place, sans vous le dire.",
      "Pour que le code soit généré plus vite.",
      "Pour remplacer les tests.",
    ],
    bonne: 1,
    explication: "L'agent ne laisse pas de trou : devant une question ouverte, il choisit la réponse la plus probable. La spécification rend ces choix visibles, et les remet à la bonne personne.",
  },
  {
    question: "Laquelle de ces phrases est un critère d'acceptation ?",
    choix: [
      "Le jumelage automatique doit bien fonctionner.",
      "Utiliser LINQ pour trier les étudiants par moyenne.",
      "Étant donné une offre comblée, quand un étudiant l'inscrit dans ses choix, alors Jumelo refuse ce choix et explique pourquoi.",
      "L'application doit être performante.",
    ],
    bonne: 2,
    explication: "Un état de départ, une action, un résultat qu'on peut observer : on peut en faire un test. Les autres sont vagues, ou décrivent le « comment ».",
  },
  {
    question: "Où va la phrase « les choix sont rangés dans une table ChoixStage » ?",
    choix: ["Dans la spécification", "Dans le plan", "Dans la constitution", "Dans AGENTS.md"],
    bonne: 1,
    explication: "C'est une décision technique propre à cette fonctionnalité. La spécification dit quoi et pourquoi ; le plan dit comment.",
  },
  {
    question: "En vous interviewant, l'agent pose une question d'affaires et propose une « réponse recommandée ». Que faites-vous ?",
    choix: [
      "Je l'accepte : l'agent a lu tout le code.",
      "Je réponds au hasard pour avancer.",
      "Je pose la question à la cliente. La recommandation n'est qu'une hypothèse plausible.",
      "Je retire la question de la spécification.",
    ],
    bonne: 2,
    explication: "L'agent connaît le code, pas les priorités de Geneviève. Sa recommandation est la suite la plus probable, pas la bonne réponse.",
  },
  {
    question: "Pendant l'implémentation, Geneviève change la règle qui départage deux étudiants. Que faites-vous en premier ?",
    choix: [
      "Je demande à l'agent de modifier le code.",
      "Je modifie la spécification, puis le plan et les tâches touchés, puis les tests et le code.",
      "Je recommence le projet.",
      "Je modifie les tests pour qu'ils passent.",
    ],
    bonne: 1,
    explication: "La spécification est le contrat. Si le code change sans elle, elle ment, et le prochain agent qui la lira refera l'ancienne règle.",
  },
];
</script>

# Séance 3 — Développement guidé par la spécification

**Lundi 7 décembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- distinguer le code « au feeling » (*vibe coding*) d'un développement **guidé par une spécification**, et savoir quand
  chacun convient ;
- rédiger une spécification : récits utilisateur, **critères d'acceptation**, cas limites, ce qui est hors portée ;
- séparer les décisions **d'affaires**, qui reviennent à la cliente, des décisions **techniques**, qui vous reviennent ;
- vous faire **interviewer par l'IA** pour compléter une demande floue ;
- passer de la spécification au **plan**, puis aux **tâches**, puis au code, avec GitHub Spec Kit.

## Déroulement

| Durée | Activité |
|---|---|
| 10 min | [**Retour sur la séance 2**](#_1-retour-sur-la-seance-2) |
| 25 min | [**Au feeling ou avec une spécification ?**](#_2-au-feeling-ou-avec-une-specification) Qui prend les décisions ? |
| 25 min | [**Anatomie d'une spécification**](#_3-anatomie-d-une-specification) : récits, critères, cas limites, hors portée. |
| 10 min | Pause |
| 20 min | [**Spec Kit**](#_4-spec-kit-de-la-specification-au-code) : interview, spécification, plan et tâches (démonstration). |
| 80 min | [**Activité en équipe de deux**](#_5-activite-choix-preferes-et-jumelage-automatique) : choix préférés et jumelage automatique. |
| 10 min | [**Bilan**](#_6-bilan) |

## 1. Retour sur la séance 2

Ouvrez votre pull request « les offres qui conviennent ».

- Avez-vous **filtré** la liste, ou **mis en évidence** les offres qui conviennent ? Qui a pris cette décision : vous,
  votre coéquipier, l'agent ?
- Votre voisin a-t-il pris la même ? Si Geneviève avait voulu l'autre, combien de fichiers faudrait-il changer ?
- Quand aucune offre ne convient à Thomas Gagnon, que dit votre écran ? Qui a écrit ce message ?

::: tip Le fil de la séance
À la séance 2, le plan a fait apparaître **une** décision d'affaires. La demande d'aujourd'hui en cache une dizaine.
Si vous ne les prenez pas, l'agent les prendra pour vous, une à une, sans vous le dire. La spécification est l'endroit
où on les écrit avant d'écrire du code.
:::

## 2. Au feeling ou avec une spécification ?

Relisez la deuxième demande du courriel de Geneviève, à la fin du README de Jumelo :

> « Et l'an prochain, j'aimerais que les étudiants puissent me donner leurs trois choix préférés, puis que
> l'application me propose un jumelage pour tout le monde d'un coup. Je ne sais pas trop comment ça devrait marcher
> quand deux étudiants veulent la même place, on s'en reparlera. »

### Ce que fait un agent avec une demande floue

Collez cette phrase dans un agent avec « implémente ça » et vous obtiendrez du code qui compile. Il aura répondu à
toutes les questions que Geneviève n'a pas tranchées : les égalités se régleront par la moyenne, un étudiant sans choix
compatible restera sans proposition, la proposition sera confirmée d'un bloc. Peut-être que c'est ce qu'elle veut.
Vous le saurez quand elle verra l'écran, après des heures de travail.

C'est la même mécanique qu'à la séance 1 : devant une question ouverte, le modèle ne laisse pas de trou, il produit la
suite **la plus probable**. Dans du code, une réponse plausible à une question d'affaires ne se remarque pas : elle
compile, et les tests que l'agent a écrits la confirment.

### Deux sortes de décisions

| | Décision d'affaires | Décision technique |
|---|---|---|
| Qui la prend | La cliente (avec vous pour l'éclairer) | L'équipe de développement |
| Où on l'écrit | La **spécification** | Le **plan** |
| Comment on la reconnaît | Geneviève verrait la différence à l'écran ou dans les résultats. | Geneviève ne verrait aucune différence. |
| Exemple | Qui obtient la dernière place ? | Une table ou trois colonnes ? |

**Exercice : qui doit trancher ? (5 min)**

<QuizRapide titre="Qui doit trancher ?" :questions="quiDecide" />

### Quand écrire une spécification ?

Pas toujours. La spécification a un coût : elle prend du temps à écrire et à garder à jour.

| Au feeling, ça suffit | Une spécification vaut la peine |
|---|---|
| Vous pouvez décrire le diff en une phrase. | Il y a des règles d'affaires à trancher. |
| Un prototype que vous allez jeter. | Une fonctionnalité qui va rester, et être modifiée. |
| Une seule conversation suffit. | Le travail s'étale sur plusieurs conversations, plusieurs jours ou plusieurs personnes. |
| Vous êtes la seule personne concernée. | Une cliente doit approuver le résultat. |
| Corriger le bogue 2, renommer une propriété. | Les choix préférés et le jumelage automatique. |

La séance 2 était entre les deux : une phrase de Geneviève, une seule décision, un plan suffisait.

## 3. Anatomie d'une spécification

Une spécification décrit **quoi** et **pourquoi**, jamais **comment**. Elle doit pouvoir être relue par la cliente :
pas de classe, pas de table, pas de WPF.

| Section | Ce qu'on y écrit |
|---|---|
| **Récits utilisateur** | Qui veut quoi, et pourquoi. Un récit par résultat utile, par ordre de priorité. |
| **Critères d'acceptation** | Pour chaque récit, des scénarios **Étant donné / Quand / Alors**, avec de vraies données. |
| **Cas limites** | Les situations rares, mais possibles : égalités, listes vides, données incohérentes. |
| **Exigences** | Les règles, numérotées, une par ligne : EF-001, EF-002… |
| **Hors portée** | Ce que cette fonctionnalité ne fait **pas**. C'est souvent la section qui évite le plus de travail. |
| **Hypothèses** | Ce qu'on a supposé sans l'avoir fait confirmer. À relire avec la cliente. |
| **Questions ouvertes** | Ce qui n'est pas encore tranché. Une spécification qui en contient n'est pas prête pour le plan. |

### Un exemple : la fonctionnalité de la séance 2

Voici ce qu'aurait pu être la spécification des offres qui conviennent. Elle est courte parce que la fonctionnalité
l'est.

```markdown
# Spécification : les offres qui conviennent à l'étudiant choisi

## Récit 1 — Voir les offres qui conviennent (priorité P1)

En tant que coordonnatrice des stages, je veux voir les offres qui conviennent à l'étudiant que je choisis, afin de ne
plus les essayer une par une.

Test indépendant : dans l'écran Jumelage, choisir un étudiant et lire la liste des offres.

Scénarios d'acceptation :

1. Étant donné Amina Diallo (développement, 91 %, anglais), quand Geneviève la choisit, alors « Développement .NET »
   (Logiciels Dumont) et « Soutien applicatif » (Assurances Lapointe) sont mises en évidence, et elles seules.
2. Étant donné Léa Morin (75 %) et l'offre de Logiciels Dumont (75 % minimum), quand Geneviève la choisit, alors cette
   offre est mise en évidence.
3. Étant donné l'offre « Développement Web » (Agence Web Caron), comblée, quand Geneviève choisit n'importe quel
   étudiant, alors cette offre n'est jamais mise en évidence.
4. Étant donné Thomas Gagnon, à qui aucune offre ne convient, quand Geneviève le choisit, alors elle lit « Aucune offre
   ne convient à Thomas Gagnon pour l'instant ».

## Cas limites

- Aucun étudiant n'est choisi : toutes les offres sont affichées, aucune n'est mise en évidence.
- Un jumelage comble une offre : elle n'est plus mise en évidence pour l'étudiant suivant.

## Exigences

- EF-001 : Une offre convient à un étudiant quand il est compatible (profil, moyenne au moins égale au minimum, permis et
  anglais si exigés) et qu'il reste au moins une place.
- EF-002 : Les offres qui conviennent sont mises en évidence ; les autres restent visibles. (Décision de Geneviève.)

## Hors portée

- Trier les offres selon les préférences de l'étudiant.
```

Remarquez :

- **Chaque scénario devient un test.** Le scénario 2 donne
  `EtudiantSelectionne_MoyenneEgaleAuMinimum_OffreConvient`. Écrits avant le code, ces tests sont ceux du TDD de la
  séance 2, et la spécification dit **lesquels** écrire.
- **Les données sont réelles.** « Amina Diallo, 91 % » se vérifie dans l'application ; « un étudiant avec une bonne
  moyenne », non.
- **La décision est nommée.** EF-002 dit qui l'a prise. Le jour où quelqu'un voudra filtrer la liste, il saura qu'il
  doit en parler à Geneviève.
- **Aucun mot technique.** Ni ViewModel, ni LINQ, ni `ObservableCollection`. Geneviève peut la relire et la signer.

**Exercice : vérifiable ou pas ? (5 min)**

<QuizRapide titre="Vérifiable ou pas ?" :questions="critereVerifiable" />

### Se faire interviewer par l'IA

Rédiger une spécification seul, c'est surtout trouver les questions. L'IA est très bonne pour ça : elle a vu des
milliers de projets semblables et sait où ils se compliquent. Inversez les rôles : au lieu de lui demander une
réponse, demandez-lui de **vous poser les questions**.

> Je veux ajouter une fonctionnalité à Jumelo. Voici ce que la cliente a écrit : « … ». Avant d'écrire quoi que ce
> soit, interviewe-moi pour bâtir la spécification. Pose une seule question à la fois, en commençant par celles qui
> changent le plus le résultat pour la cliente. Pour chaque question, propose deux ou trois réponses possibles et leurs
> conséquences. Ne propose aucune solution technique et n'écris aucun code. Quand il ne reste plus de question
> importante, résume les décisions prises, en liste.

Ce prompt fonctionne avec n'importe quel outil. Trois règles pour en tirer quelque chose :

- **Une question à la fois.** Dix questions d'un coup, c'est dix réponses bâclées.
- **Une question d'affaires se pose à la cliente.** Si vous ne connaissez pas la réponse, ne l'inventez pas : notez-la
  dans les questions ouvertes et demandez-la.
- **La « réponse recommandée » de l'agent n'est qu'une hypothèse.** Elle est plausible, pas forcément juste. Si vous
  l'acceptez, elle va dans les hypothèses de la spécification, pour que la cliente puisse la contredire.

## 4. Spec Kit : de la spécification au code

[GitHub Spec Kit](https://github.com/github/spec-kit) est un outil libre qui organise ce travail en étapes. Chaque étape
est une commande que vous lancez dans le chat de Copilot, et chaque étape produit un fichier Markdown que vous relisez
avant de passer à la suivante.

```mermaid
flowchart LR
  A[Demande floue] --> B[Spécification]
  B -- Questions ouvertes --> C[Réponses de la cliente]
  C --> B
  B --> D[Plan]
  D --> E[Tâches]
  E --> F[Code, tâche par tâche]
```

### Les commandes

| Commande | Ce qu'elle produit | Vous relisez |
|---|---|---|
| `/speckit-constitution` | `.specify/memory/constitution.md` : les principes que tout plan doit respecter. Une fois par projet. | Chaque principe est-il vérifiable ? |
| `/speckit-specify` | `specs/001-…/spec.md` : récits, scénarios, exigences, hypothèses. | Les décisions prises à votre place, surtout dans les hypothèses. |
| `/speckit-clarify` | Jusqu'à cinq questions, une à la fois ; les réponses sont ajoutées à la section `Clarifications` de la spec. | Les réponses viennent-elles de la cliente ? |
| `/speckit-plan` | `plan.md`, `data-model.md`, `research.md` et d'autres : le **comment**. | La vérification de la constitution (*Constitution Check*), les classes et les tables prévues. |
| `/speckit-tasks` | `tasks.md` : des tâches numérotées, groupées par récit, `[P]` quand elles peuvent se faire en parallèle. | Les tests viennent-ils avant le code ? |
| `/speckit-analyze` | Un rapport, sans rien modifier : ce qui se contredit entre la spec, le plan et les tâches. Facultatif. | Les incohérences signalées. |
| `/speckit-implement` | Le code, en suivant `tasks.md`. | Le diff, les tests, l'application. |

Dans des tutoriels plus anciens, vous verrez `/speckit.specify`, avec un point, et l'option `--ai` : c'est le même
outil, dans une version antérieure.

::: info Spec Kit est fait de skills
Dans Copilot, chaque commande est un **skill** installé dans `.github/skills/speckit-…/SKILL.md`. Vous écrirez les
vôtres à la séance 4. Ouvrez-en un : ce sont des instructions en Markdown, rien de plus.
:::

### La constitution et AGENTS.md

Vous avez déjà un `AGENTS.md`. La constitution ne le remplace pas : les deux n'ont pas le même rôle.

| | `AGENTS.md` | Constitution |
|---|---|---|
| Quand l'agent la lit | À chaque requête. | Aux étapes de Spec Kit, surtout pendant le plan. |
| Ce qu'elle contient | Comment travailler dans ce dépôt : commandes, conventions, interdits. | Les principes qui servent à **juger un plan**. |
| Exemple | « Avant de terminer, lance `dotnet test`. » | « Chaque comportement est couvert par un test écrit avant le code. » |

Ne recopiez pas l'un dans l'autre, et surtout, qu'ils ne se contredisent pas : un agent qui reçoit deux règles
contraires en choisit une, et pas forcément la bonne.

### Ce qui reste votre travail

Spec Kit ne prend aucune décision à votre place, il les rend visibles. Un plan généré à partir d'une spécification
bâclée est un plan bâclé, bien présenté. Les fichiers de Spec Kit sont longs : la tentation de les accepter sans les
lire est forte. C'est exactement là que les décisions passent inaperçues.

## 5. Activité : choix préférés et jumelage automatique

Vous travaillez **en équipe de deux**, dans le dépôt Jumelo de l'un de vous deux. Ajoutez l'autre comme collaborateur
(**Settings** › **Collaborators**) pour qu'il puisse pousser.

**L'enseignant joue Geneviève.** Les questions d'affaires, posez-les-lui : il répondra comme la cliente, avec ses
hésitations.

### Étape 1 : installer Spec Kit dans le dépôt (10 min)

Spec Kit est installé sur votre poste (voir l'accueil du site). Vérifiez-le, puis ajoutez-le au dépôt, sur `main`,
après avoir tout commité :

```powershell
specify version
git switch main
git status
specify init --here --force --integration copilot --script ps
```

`--force` confirme l'installation dans un dossier qui n'est pas vide. Regardez ce qui a été ajouté (`git status`),
puis commitez et créez la branche de la fonctionnalité :

```powershell
git add -A
git commit -m "Ajouter Spec Kit"
git switch -c choix-preferes
```

Dans VS Code, ouvrez une **nouvelle conversation** en mode **Agent** et tapez `/speckit` : les commandes doivent
apparaître dans la liste.

### Étape 2 : la constitution (10 min)

Lancez `/speckit-constitution` en donnant vos principes. Par exemple :

> /speckit-constitution Jumelo est une application WPF en .NET 10. Principes : MVVM strict avec nos classes maison,
> sans code dans le code-behind ni règle d'affaires dans un ViewModel ; les règles d'affaires sont dans Model et
> testées sans base de données ; chaque comportement est couvert par un test écrit avant le code et vu en échec ;
> aucun nouveau paquet NuGet sans justification dans le plan ; la solution la plus simple qui respecte la
> spécification. Les documents de spécification sont rédigés en français. Garde le fichier court.

Relisez `.specify/memory/constitution.md`. Retirez ce que vous n'avez pas demandé, vérifiez qu'il ne contredit pas
votre `AGENTS.md`, et commitez.

### Étape 3 : la spécification (15 min)

Lancez `/speckit-specify` avec la demande de Geneviève. Donnez le **quoi** et le **pourquoi**, rien sur le comment :

> /speckit-specify La coordonnatrice des stages veut que chaque étudiant sans stage puisse donner jusqu'à trois offres
> préférées, par ordre de préférence, puis que Jumelo lui propose d'un coup un jumelage pour tous les étudiants. Elle
> veut réviser la proposition avant de la confirmer. Voici son courriel : « … ».

L'agent crée `specs/001-…/spec.md`. Lisez-le **en entier**, crayon à la main, et cherchez :

- les marqueurs `[NEEDS CLARIFICATION]` : les questions que l'agent a vues ;
- la section des **hypothèses** (*Assumptions*) : les décisions que l'agent a prises **sans vous les poser**. Pour
  chacune : est-ce une décision d'affaires ? Si oui, elle doit être confirmée par Geneviève ;
- tout mot technique (classe, table, écran WPF) : il n'a rien à faire là.

Les décisions que votre spécification doit trancher, au minimum :

- Qui saisit les choix : les étudiants, ou Geneviève ? (Et donc, qu'est-ce qui est hors portée ?)
- Un choix sur une offre incompatible ou comblée est-il refusé à la saisie, ou ignoré au moment de la proposition ?
- Deux étudiants veulent la dernière place : qui l'obtient ?
- Un étudiant dont aucun choix ne peut être satisfait : que montre la proposition ?
- Les étudiants qui ont déjà un stage, et ceux qui n'ont donné aucun choix ?
- Geneviève peut-elle modifier la proposition avant de la confirmer ? Relancer le calcul ?

### Étape 4 : clarifier avec la cliente (15 min)

Lancez `/speckit-clarify`. L'agent pose au plus cinq questions, une à la fois, souvent avec une réponse recommandée.

- Une question **technique** : répondez vous-mêmes.
- Une question **d'affaires** : levez la main, et posez-la à Geneviève. Ne prenez pas la recommandation de l'agent sans
  la lui soumettre.

Ce cas tiré des données de départ vous servira. Il ne reste qu'**une** place à l'offre « Soutien technique et parc
informatique » du cégep, et deux à « Technicien réseau en entreprise » chez Technologies Simard, qui exige un permis.

| Étudiant | Moyenne | Exigences | 1er choix | 2e choix |
|---|---|---|---|---|
| Gabriel Ouellet | 90 % | permis | Soutien technique (cégep) | Technicien réseau (Simard) |
| Félix Tremblay | 72 % | permis | Soutien technique (cégep) | Technicien réseau (Simard) |
| William Pelletier | 77 % | ni permis ni anglais | Soutien technique (cégep) | — |

Si la meilleure moyenne passe en premier, Gabriel obtient le cégep, et William, qui n'est compatible avec aucune autre
offre, reste sans stage. Pourtant, il existe une proposition qui place les trois. Que veut Geneviève ? Le scénario,
avec sa réponse, doit être dans votre spécification.

Quand les réponses sont dans la section `Clarifications`, vérifiez que le reste de la spécification a été mis à jour
en conséquence, puis commitez.

### Étape 5 : révision par une autre équipe (10 min)

Changez de poste avec une autre équipe pour 10 minutes. Lisez leur spécification et écrivez vos remarques dans un
fichier `revision.md`, dans leur dossier `specs/001-…/` :

- Chaque scénario d'acceptation peut-il devenir un test ? Lequel ne le pourrait pas ?
- Les six décisions de l'étape 3 sont-elles écrites ? Laquelle manque ?
- Reste-t-il un mot technique ?
- Qu'est-ce qui est hors portée ? Est-ce dit ?

De retour à votre poste, corrigez votre spécification à partir de leurs remarques et commitez le tout.

### Étape 6 : le plan et les tâches (20 min)

Lancez `/speckit-plan`. C'est maintenant que vous donnez le **comment** :

> /speckit-plan WPF en .NET 10 avec nos classes MVVM maison, EF Core avec SQLite, tests xUnit et Moq. Le calcul de la
> proposition est dans Model, testable sans base de données, et réutilise VerificateurCompatibilite. La confirmation
> passe par ServiceJumelage, pour que les règles existantes s'appliquent.

Relisez `plan.md` et `data-model.md` :

- La vérification de la constitution (*Constitution Check*) est-elle réussie ? Si un principe est violé, le plan dit-il
  pourquoi ?
- Les nouvelles classes et tables vous semblent-elles nécessaires ? Le plan ajoute-t-il un paquet ?
- Le plan respecte-t-il **toutes** les décisions de la spécification ? Cherchez celle de William.

Lancez ensuite `/speckit-tasks`, puis lisez `tasks.md`. Si vous n'y voyez aucune tâche de test, ou si les tests
viennent après le code, votre constitution n'a pas fait son travail : corrigez-la, puis régénérez les tâches.
`/speckit-analyze` peut vous signaler les incohérences entre les trois fichiers. Commitez.

::: tip Une nouvelle table dans la base
Jumelo crée sa base avec `EnsureCreated`, qui ne modifie jamais une base qui existe déjà. Après un changement du
modèle, fermez l'application et supprimez le fichier `.db` indiqué dans `Jumelo/appsettings.json` : il sera recréé au
prochain lancement.
:::

### Étape 7 : implémenter, tâche par tâche (après la séance)

Ne lancez pas `/speckit-implement` sur tout `tasks.md` d'un coup : vous obtiendriez des centaines de lignes à relire en
une fois. Avancez par phase, ou par quelques tâches :

> /speckit-implement Seulement les tâches T001 à T005, puis arrête-toi.

Après chaque groupe de tâches : `dotnet test`, relecture du diff, `git diff HEAD -- Jumelo.Tests` si les tests avaient
été commités avant, puis un commit. Cochez les tâches faites dans `tasks.md` si l'agent ne l'a pas fait.

::: warning Si le besoin change
Geneviève change d'avis en cours de route ? Ne demandez pas à l'agent de modifier le code. Modifiez **d'abord** la
spécification, puis le plan et les tâches touchés, puis les tests, puis le code. Sinon, la spécification ment, et le
prochain agent qui la lira refera l'ancienne règle.
:::

### Étape 8 : pull request

Ouvrez une pull request vers `main`. Dans la description, donnez le lien vers votre `spec.md`. Dans la section
« Utilisation de l'IA », notez au moins **une hypothèse de l'agent que vous avez rejetée** et la décision de Geneviève
qui l'a remplacée.

À terminer avant la séance 4 : la spécification, le plan et les tâches, et au moins le **premier récit utilisateur**
implémenté.

## 6. Bilan

<QuizRapide titre="Bilan de la séance" :questions="bilan" />

## Notions à retenir

- Une spécification oblige à prendre les décisions d'affaires. Sans elle, l'IA les prend à votre place, sans vous le
  dire, et le code compile quand même.
- Une décision d'affaires revient à la cliente ; une décision technique, à l'équipe. La première va dans la
  spécification, la seconde dans le plan.
- La spécification dit **quoi** et **pourquoi**, jamais **comment**. La cliente doit pouvoir la relire.
- Un critère d'acceptation est vérifiable : on peut en faire un test. Étant donné, quand, alors, avec de vraies
  données.
- L'IA est meilleure pour poser les questions que pour répondre aux questions d'affaires. Sa réponse recommandée est
  une hypothèse.
- Spécification, plan, tâches, code : chaque étape se relit avant la suivante, parce qu'une erreur coûte plus cher à
  chaque étape.
- La spécification est le contrat entre la cliente, vous et l'agent. Quand le besoin change, on modifie la spécification
  d'abord.
