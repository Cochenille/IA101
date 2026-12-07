---
outline: [2, 3]
---

<script setup>
const quiDecide = [
  {
    question: "Un client peut-il utiliser deux codes promo dans la même commande ?",
    choix: ["Le client", "L'équipe de développement"],
    bonne: 0,
    explication: "Deux codes de 50 %, et l'article est gratuit. C'est une décision d'affaires, avec de l'argent en jeu. Si personne ne la tranche, l'agent en prendra une, sans le dire.",
  },
  {
    question: "Faut-il ranger les codes promo dans une table de la base de données, ou dans un fichier JSON ?",
    choix: ["Le client", "L'équipe de développement"],
    bonne: 1,
    explication: "Le client ne verra jamais la différence. C'est une décision technique : elle va dans le plan, pas dans la spécification.",
  },
  {
    question: "Un étudiant reprend un examen. Garde-t-on la meilleure des deux notes, ou la dernière ?",
    choix: ["Le client", "L'équipe de développement"],
    bonne: 0,
    explication: "C'est une règle du département, pas du code. Et la réponse change la note d'un étudiant.",
  },
  {
    question: "La moyenne est-elle calculée avec LINQ ou avec une boucle ?",
    choix: ["Le client", "L'équipe de développement"],
    bonne: 1,
    explication: "Même résultat, aucune différence pour l'utilisateur. Décision technique.",
  },
  {
    question: "Une réservation de salle peut-elle être annulée la veille ? Le jour même ?",
    choix: ["Le client", "L'équipe de développement"],
    bonne: 0,
    explication: "C'est la façon de travailler du client qui est en jeu, et la réponse change ce que l'application accepte.",
  },
  {
    question: "Le calcul du rabais est-il une nouvelle classe, ou une méthode du panier ?",
    choix: ["Le client", "L'équipe de développement"],
    bonne: 1,
    explication: "Décision technique. La spécification dit ce que le rabais doit donner, pas où on le calcule.",
  },
];

const critereVerifiable = [
  {
    question: "Ce critère a-t-il sa place dans la spécification ?",
    code: "Le rabais doit être appliqué correctement.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 1,
    explication: "Correctement selon qui ? Aucun test ne peut le vérifier. Donnez un exemple chiffré : un panier, un code, le total attendu.",
  },
  {
    question: "Et celui-ci ?",
    code: "Étant donné un panier de 80 $ et le code ETE10 (10 %), quand le client entre ETE10, alors le total avant taxes est de 72 $.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 0,
    explication: "Un état de départ, une action, un résultat observable, avec de vraies valeurs : c'est déjà un test.",
  },
  {
    question: "Et celui-ci ?",
    code: "La page de paiement doit être conviviale et intuitive.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 1,
    explication: "Tout le monde est d'accord, et personne ne peut le vérifier. Dites ce que l'utilisateur doit pouvoir faire et voir.",
  },
  {
    question: "Et celui-ci ?",
    code: "Les codes promo sont gardés dans un Dictionary<string, CodePromo>.",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 2,
    explication: "C'est un choix d'implémentation : il va dans le plan. Une spécification qui nomme des classes est déjà un plan, et le client ne peut plus la relire.",
  },
  {
    question: "Et celui-ci ?",
    code: "Un code expiré est refusé avec le message « Ce code est expiré ».",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 0,
    explication: "Court, précis, et un test unitaire peut le vérifier.",
  },
  {
    question: "Et le dernier ?",
    code: "Arrondir le rabais avec Math.Round(rabais, 2, MidpointRounding.ToZero).",
    choix: ["Vérifiable", "Trop vague", "C'est du « comment »"],
    bonne: 2,
    explication: "La décision d'affaires, c'est « arrondi en faveur du client ». La façon de l'écrire en C# va dans le plan, ou dans le code.",
  },
];

const bilan = [
  {
    question: "Pourquoi écrire une spécification avant de demander le code à un agent ?",
    choix: [
      "Pour garder une trace écrite de ce que le client a demandé.",
      "Pour que les tests soient plus faciles à écrire ensuite.",
      "Pour trancher soi-même les décisions d'affaires du projet.",
      "Pour éviter que l'agent produise du code inutile.",
    ],
    bonne: 2,
    explication: "Les trois autres sont de vrais bénéfices, et ils arrivent pour la plupart. Mais ce sont des effets. La raison d'être de la spécification est ailleurs : un agent ne laisse jamais un trou. Devant une question d'affaires que personne n'a tranchée, il répond à votre place, sans le dire, et le code compile quand même.",
  },
  {
    question: "Laquelle de ces phrases est un critère d'acceptation ?",
    choix: [
      "Étant donné 3 jours de retard, les frais sont de 0,75 $.",
      "Les frais sont de 0,25 $ par jour de retard entamé.",
      "Les frais sont arrondis au cent, en faveur de l'usager.",
      "Le calcul des frais est couvert par un test automatisé.",
    ],
    bonne: 0,
    explication: "Les quatre ont leur place dans une spécification, mais trois sont des exigences : elles énoncent une règle. Un critère d'acceptation est un scénario — un état de départ, une action, un résultat chiffré — et c'est cette forme-là qui devient un test directement. C'est aussi elle qui fait sortir les cas limites : « 0,25 $ par jour » ne dit pas ce que vaut une demi-journée.",
  },
  {
    question: "Où va la phrase « le rabais est arrondi au cent, en faveur du client » ?",
    choix: ["Dans le plan", "Dans AGENTS.md", "Dans la constitution", "Dans la spécification"],
    bonne: 3,
    explication: "L'arrondi a l'air technique, et c'est le piège : « en faveur du client » change ce que le client paie, donc c'est lui qui tranche. La façon de l'écrire en C# — quel MidpointRounding — va dans le plan. La constitution porte des principes qui servent à juger n'importe quel plan ; AGENTS.md, la façon de travailler dans le dépôt.",
  },
  {
    question: "Vous voulez que tout plan généré soit refusé s'il prévoit d'écrire le code avant les tests. Où écrivez-vous cette règle ?",
    choix: [
      "Dans AGENTS.md, qui est lu à chaque requête.",
      "Dans la constitution, vérifiée par chaque plan.",
      "Dans la spécification, que le client approuve.",
      "Dans les tâches, où l'ordre est déjà visible.",
    ],
    bonne: 1,
    explication: "AGENTS.md serait bien lu à chaque requête, mais rien ne vérifie qu'il a été suivi : vous le découvririez en relisant le plan, ou jamais. La constitution, elle, est une barrière — le Constitution Check du plan échoue, ou la dérogation doit être justifiée par écrit. La spécification, elle, dit ce que le logiciel fait, pas comment on le construit.",
  },
  {
    question: "L'agent vous interviewe, propose une « réponse recommandée » à une question d'affaires, et vous ne connaissez pas la réponse du client. Que faites-vous ?",
    choix: [
      "Je l'accepte et je la note dans les hypothèses.",
      "Je la note dans les questions ouvertes et je demande.",
      "Je lui donne plus de contexte pour qu'il tranche mieux.",
      "Je l'accepte : il a lu toute la spécification.",
    ],
    bonne: 1,
    explication: "L'option des hypothèses est la plus tentante, et elle est parfois la bonne — mais les hypothèses servent à ce qu'on ne peut pas faire confirmer tout de suite. Quand le client est joignable, une question ouverte vaut mieux. Et donner plus de contexte technique à l'agent ne l'aidera pas : il connaît le code, pas les priorités du client.",
  },
  {
    question: "Pendant l'implémentation, le client change une règle de calcul. Que faites-vous en premier ?",
    choix: [
      "Je modifie les tests, puis je fais passer le code.",
      "Je modifie le code, puis la spécification à la fin.",
      "J'écris une nouvelle spécification pour ce changement.",
      "Je modifie la spécification, puis ce qui en découle.",
    ],
    bonne: 3,
    explication: "Commencer par les tests est le bon réflexe en TDD, et c'est pour ça que c'est le piège : ici, la spécification est le contrat. Si elle ne change pas, elle ment, le prochain agent qui la lira refera l'ancienne règle, et vos tests la contrediront. La remettre à jour « à la fin » revient au même, et une seconde spécification laisse deux documents qui se contredisent.",
  },
];
</script>

# Séance 3 — Développement guidé par la spécification

**Lundi 7 décembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- distinguer le code « au feeling » (*vibe coding*) d'un développement **guidé par une spécification**, et savoir quand
  chacun convient ;
- séparer les décisions **d'affaires**, qui reviennent au client, des décisions **techniques**, qui vous reviennent ;
- rédiger une spécification : récits utilisateur, **critères d'acceptation**, cas limites, ce qui est hors portée ;
- vous faire **interviewer par l'IA** pour compléter une demande floue ;
- passer de la spécification au **plan**, puis aux **tâches**, puis au code, avec GitHub Spec Kit.

## Déroulement

| Durée | Activité |
|---|---|
| 10 min | [**D'où vient le développement guidé par la spécification ?**](#_1-d-ou-vient-le-developpement-guide-par-la-specification) |
| 20 min | [**Au feeling ou avec une spécification ?**](#_2-au-feeling-ou-avec-une-specification) Qui prend les décisions ? |
| 20 min | [**Anatomie d'une spécification**](#_3-anatomie-d-une-specification) : récits, critères, cas limites, hors portée. |
| 10 min | Pause |
| 20 min | [**Spec Kit**](#_4-spec-kit-de-la-specification-au-code) : spécification, plan et tâches (démonstration). |
| 90 min | [**Activité en équipe de deux**](#_5-activite-les-frais-de-retard-de-la-bibliotheque) : les frais de retard de la bibliothèque. |
| 10 min | [**Bilan**](#_6-bilan) |

## 1. D'où vient le développement guidé par la spécification ?

Le développement guidé par la spécification (*spec-driven development*, ou SDD) consiste à écrire **ce que le logiciel
doit faire** avant de demander à qui que ce soit, humain ou agent, de l'écrire. La spécification devient la source de
vérité : le plan, les tâches, les tests et le code en découlent, et c'est elle qu'on modifie quand le besoin change.

### Une vieille idée

Décrire avant de coder n'a rien de neuf. Chaque génération de développeurs a cherché la bonne quantité de
spécification : assez pour s'entendre avec le client, pas assez pour s'y noyer.

| Époque | L'idée | Ce que vous en connaissez déjà |
|---|---|---|
| Années 1970 | **Cahier des charges** et cycle en cascade : toute la spécification d'abord, tout le code ensuite. | Les documents de centaines de pages, désuets avant la fin du projet. |
| 1986 | **Programmation par contrat** (Bertrand Meyer) : chaque méthode déclare ce qu'elle exige et ce qu'elle garantit. | Les `ArgumentException` au début d'une méthode. |
| Fin des années 1990 | **Récits utilisateur** (*Extreme Programming*) : « En tant que…, je veux…, afin de… ». | Les récits de vos projets de session. |
| 2001 | **Manifeste agile** : des logiciels opérationnels plus qu'une documentation exhaustive. | Les sprints, le backlog. |
| 2002 | **TDD** (Kent Beck) : le test écrit d'abord est une spécification qu'on peut exécuter. | La séance 2. |
| 2006 | **BDD** (Dan North) : des scénarios *Given / When / Then* que le client peut lire. | Les critères d'acceptation de cette séance. |
| 2011 | **Spécification par l'exemple** (Gojko Adzic) ; **Swagger**, devenu OpenAPI, pour décrire une API avant de la coder. | Les exemples chiffrés, la documentation d'une API web. |
| 2025 | Le *vibe coding*, puis le **SDD** pour les agents : Kiro (Amazon), Spec Kit (GitHub). | Cette séance. |

Le balancier a oscillé entre deux excès : trop de documents avec la cascade, trop peu avec un agilisme mal compris.
Le SDD d'aujourd'hui garde la leçon de l'agile : une spécification **courte**, par fonctionnalité, qui évolue avec le
projet.

### Pourquoi ça revient maintenant

En février 2025, Andrej Karpathy, un des fondateurs d'OpenAI, décrit sur X ce qu'il appelle le *vibe coding* : on
décrit ce qu'on veut, on accepte ce que l'IA produit sans lire le code, et on recommence tant que ça a l'air de
marcher. Le terme est partout en quelques semaines ; le dictionnaire Collins en fait son mot de l'année 2025.

Pour un prototype de fin de semaine, ça fonctionne. Pour un logiciel qu'on maintient, les problèmes arrivent vite : du
code que personne n'a lu, des décisions que personne n'a prises, et aucune trace de ce qui était voulu. La réponse de
l'industrie arrive la même année :

- **juillet 2025** : Amazon lance **Kiro**, un éditeur qui transforme un prompt en exigences, en conception, puis en
  tâches, avant d'écrire du code ;
- **septembre 2025** : GitHub publie **Spec Kit**, en logiciel libre, compatible avec Copilot et d'autres agents.

L'idée est vieille, mais trois choses ont changé avec les agents :

1. **Écrire du code ne coûte presque plus rien.** Ce qui reste rare, c'est de savoir **quoi** écrire, et de vérifier
   que c'est bien ça.
2. **L'agent n'a pas de mémoire** (séance 1). Une spécification commitée dans le dépôt est ce qui survit d'une
   conversation à l'autre, d'un agent à l'autre, d'un coéquipier à l'autre.
3. **L'agent ne pose pas de questions** s'il n'y est pas obligé : il comble les trous avec le plus probable. La
   spécification est l'endroit où les trous se voient.

### Pourquoi on vous l'enseigne

- **C'est ce qui ne change pas d'un outil à l'autre.** Spec Kit, Kiro ou l'outil de l'an prochain : transformer une
  demande floue en critères vérifiables a toujours été le travail d'un développeur, et le sera encore.
- **C'est là que votre valeur se déplace.** Si un agent écrit le code en quelques minutes, ce qu'on attend de vous en
  stage, c'est de poser les bonnes questions au client, de découper le travail et de vérifier le résultat.
- **C'est ce qui évite le piège le plus coûteux** : du code qui compile, qui passe ses tests, et qui répond à la
  mauvaise question.

::: warning Ce n'est pas un retour à la cascade
Une spécification de 40 pages écrite seul pendant deux semaines a les mêmes défauts qu'en 1975. On vise une page par
fonctionnalité, relue avec le client, modifiée dès que le besoin change. Et pour un petit changement, on s'en passe :
c'est le sujet de la section suivante.
:::

## 2. Au feeling ou avec une spécification ?

### Ce que fait un agent avec une demande floue

Vous travaillez sur une boutique en ligne. Le client vous écrit : « Ajoute un code promo au panier. » Vous collez la
phrase dans un agent, et il produit ceci, qui compile :

```csharp
public decimal AppliquerCodePromo(string code)
{
    CodePromo? promo = _codes.FirstOrDefault(c => c.Code == code); // ①
    if (promo == null || promo.Expiration < DateTime.Now) // ②
    {
        return Total;
    }

    _rabais += Total * promo.Pourcentage / 100; // ③
    return Math.Round(Total - _rabais, 2); // ④
}
```

Le code a l'air correct. Pourtant, il a répondu à des questions que **personne ne lui a posées** :

| | Ce que le code a décidé | Le client était-il d'accord ? |
|---|---|---|
| ① | « ete10 » ne trouve pas « ETE10 ». | Personne ne lui a demandé. |
| ② | Un code expire à l'heure du serveur, et un code refusé ne donne aucun message. | Personne ne lui a demandé. |
| ③ | Les codes se cumulent. Le **même** code peut être appliqué deux fois. | Sûrement pas. |
| ④ | Arrondi au plus proche. Le rabais s'applique sur le total, taxes comprises ou non ? | Personne ne lui a demandé. |

C'est la même mécanique qu'à la séance 1 : devant une question ouverte, le modèle ne laisse pas de trou, il produit la
suite **la plus probable**. Dans du code, une réponse plausible à une question d'affaires ne se remarque pas : elle
compile, et les tests que l'agent a écrits la confirment. On la découvre quand un client utilise son code trois fois.

### Deux sortes de décisions

| | Décision d'affaires | Décision technique |
|---|---|---|
| Qui la prend | Le client (avec vous pour l'éclairer) | L'équipe de développement |
| Où on l'écrit | La **spécification** | Le **plan** |
| Comment on la reconnaît | Le client verrait la différence à l'écran ou dans les résultats. | Le client ne verrait aucune différence. |
| Exemple | Deux codes promo peuvent-ils se cumuler ? | Une table ou un fichier JSON ? |

**Exercice : qui doit trancher ? (5 min)**

<QuizRapide titre="Qui doit trancher ?" :questions="quiDecide" />

### Quand écrire une spécification ?

Pas toujours. La spécification a un coût : elle prend du temps à écrire et à garder à jour.

| Au feeling, ça suffit | Une spécification vaut la peine |
|---|---|
| Vous pouvez décrire le diff en une phrase. | Il y a des règles d'affaires à trancher. |
| Un prototype que vous allez jeter. | Une fonctionnalité qui va rester, et être modifiée. |
| Une seule conversation suffit. | Le travail s'étale sur plusieurs conversations, plusieurs jours ou plusieurs personnes. |
| Vous êtes la seule personne concernée. | Un client doit approuver le résultat. |
| Renommer une propriété, corriger un `<` en `<=`. | Un code promo, un calcul de frais, une règle de réservation. |

## 3. Anatomie d'une spécification

Une spécification décrit **quoi** et **pourquoi**, jamais **comment**. Elle doit pouvoir être relue par le client :
pas de classe, pas de table, pas de nom de méthode.

| Section | Ce qu'on y écrit |
|---|---|
| **Récits utilisateur** | Qui veut quoi, et pourquoi. Un récit par résultat utile, par ordre de priorité. |
| **Critères d'acceptation** | Pour chaque récit, des scénarios **Étant donné / Quand / Alors**, avec de vraies valeurs. |
| **Cas limites** | Les situations rares, mais possibles : égalités, listes vides, données incohérentes. |
| **Exigences** | Les règles, numérotées, une par ligne : EF-001, EF-002… |
| **Hors portée** | Ce que cette fonctionnalité ne fait **pas**. C'est souvent la section qui évite le plus de travail. |
| **Hypothèses** | Ce qu'on a supposé sans l'avoir fait confirmer. À relire avec le client. |
| **Questions ouvertes** | Ce qui n'est pas encore tranché. Une spécification qui en contient n'est pas prête pour le plan. |

### Un exemple : le code promo

Voici le code promo, cette fois avec une spécification. Elle est courte parce que la fonctionnalité l'est.

```markdown
# Spécification : code promo au panier

## Récit 1 — Appliquer un code promo (priorité P1)

En tant que client de la boutique, je veux entrer un code promo au moment de payer, afin d'obtenir le rabais annoncé
dans l'infolettre.

Scénarios d'acceptation :

1. Étant donné un panier de 80 $ et le code ETE10 (10 %), quand le client entre ETE10, alors le total avant taxes est
   de 72 $.
2. Étant donné un panier de 30 $ et le code ETE10, valide à partir de 50 $ d'achat, quand le client entre ETE10, alors
   le code est refusé avec le message « Ce code s'applique à partir de 50 $ d'achat ».
3. Étant donné le code ETE10, valide jusqu'au 31 août inclusivement, quand le client l'entre le 1er septembre, alors
   le code est refusé avec le message « Ce code est expiré ».
4. Étant donné un panier où ETE10 est déjà appliqué, quand le client entre le code RENTREE15, alors RENTREE15 remplace
   ETE10.

## Cas limites

- Le client entre « ete10 » en minuscules : le code est accepté.
- Le client retire un article et le panier passe sous le minimum : le code est retiré, avec un message.

## Exigences

- EF-001 : Un seul code promo par commande. (Décision du client)
- EF-002 : Le rabais s'applique avant les taxes.
- EF-003 : Le rabais est arrondi au cent, en faveur du client.

## Hors portée

- Créer et modifier les codes promo : le service marketing les fournit.

## Hypothèses

- Tous les codes sont en pourcentage, aucun en montant fixe. (À confirmer avec le client)
```

Remarquez :

- **Les quatre décisions cachées du code de tout à l'heure sont maintenant écrites.** Le client peut les lire, et les
  contredire.
- **Les valeurs sont réelles.** « Un panier de 80 $ et 10 % donnent 72 $ » se vérifie ; « un rabais correct », non.
- **Aucun mot technique.** Ni `Dictionary`, ni `Math.Round`, ni table. Le client peut la relire et la signer.
- **L'hypothèse est signalée.** Si le client a des codes « 5 $ de rabais », on le saura avant d'écrire le code.

### Chaque scénario devient un test

Un bon critère d'acceptation se traduit presque mot à mot en test. Le scénario 1 donne :

```csharp
[Fact]
public void AppliquerCode_PanierDe80EtCodeDe10Pourcent_TotalDe72()
{
    // Étant donné un panier de 80 $ et le code ETE10 (10 %)
    var ete10 = new CodePromo("ETE10", pourcentage: 10, minimum: 0m,
                              fin: new DateOnly(2026, 8, 31));
    var panier = new Panier(codesValides: [ete10]);
    panier.Ajouter("Chandail", 80.00m);

    // Quand le client entre ETE10
    panier.AppliquerCode("ETE10", aujourdhui: new DateOnly(2026, 7, 15));

    // Alors le total avant taxes est de 72 $
    Assert.Equal(72.00m, panier.TotalAvantTaxes);
}
```

Écrits **avant** le code, ces tests sont ceux du TDD de la séance 2. La spécification vous dit **lesquels** écrire.

**Exercice : vérifiable ou pas ? (5 min)**

<QuizRapide titre="Vérifiable ou pas ?" :questions="critereVerifiable" />

### Se faire interviewer par l'IA

Rédiger une spécification, c'est surtout trouver les questions. L'IA est très bonne pour ça : elle a vu des milliers
de projets semblables et sait où ils se compliquent. Inversez les rôles : au lieu de lui demander une réponse,
demandez-lui de **vous poser les questions**.

> Je veux ajouter une fonctionnalité. Voici ce que le client a écrit : « … ». Avant d'écrire quoi que ce soit,
> interviewe-moi pour bâtir la spécification. Pose une seule question à la fois, en commençant par celles qui changent
> le plus le résultat pour le client. Pour chaque question, propose deux ou trois réponses possibles et leurs
> conséquences. Ne propose aucune solution technique et n'écris aucun code. Quand il ne reste plus de question
> importante, résume les décisions prises, en liste.

Ce prompt fonctionne avec n'importe quel outil. Pour le code promo, un échange ressemble à ceci :

> **IA** : Un client peut-il utiliser plusieurs codes dans la même commande ?
> a) Non : un nouveau code remplace l'ancien. b) Oui, les rabais se cumulent. c) Oui, mais seul le meilleur s'applique.
> Avec b), deux codes de 50 % rendent la commande gratuite. Je recommande a).
>
> **Vous** : Je ne sais pas, je vais le demander au client. Note-le dans les questions ouvertes. Question suivante.

Trois règles pour en tirer quelque chose :

- **Une question à la fois.** Dix questions d'un coup, c'est dix réponses bâclées.
- **Une question d'affaires se pose au client.** Si vous ne connaissez pas la réponse, ne l'inventez pas : notez-la
  dans les questions ouvertes et demandez-la.
- **La « réponse recommandée » de l'agent n'est qu'une hypothèse.** Elle est plausible, pas forcément juste. Si vous
  l'acceptez, elle va dans les hypothèses de la spécification, pour que le client puisse la contredire.

## 4. Spec Kit : de la spécification au code

[GitHub Spec Kit](https://github.com/github/spec-kit) est un outil libre qui organise ce travail en étapes. Chaque étape
est une commande que vous lancez dans le chat de Copilot, et chaque étape produit un fichier Markdown que vous relisez
avant de passer à la suivante.

```mermaid
flowchart LR
  A[Demande floue] --> B[Spécification]
  B -- Questions ouvertes --> C[Réponses du client]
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
| `/speckit-clarify` | Jusqu'à cinq questions, une à la fois ; les réponses sont ajoutées à la section `Clarifications` de la spec. | Les réponses viennent-elles du client ? |
| `/speckit-plan` | `plan.md`, `data-model.md`, `research.md` et d'autres : le **comment**. | La vérification de la constitution (*Constitution Check*), les classes prévues. |
| `/speckit-tasks` | `tasks.md` : des tâches numérotées, groupées par récit. | Les tests viennent-ils avant le code ? |
| `/speckit-analyze` | Un rapport, sans rien modifier : ce qui se contredit entre la spec, le plan et les tâches. Facultatif. | Les incohérences signalées. |
| `/speckit-implement` | Le code, en suivant `tasks.md`. | Le diff, les tests. |

Dans des tutoriels plus anciens, vous verrez `/speckit.specify`, avec un point, et l'option `--ai` : c'est le même
outil, dans une version antérieure.

### Un plan par fonctionnalité, pas un plan par projet

C'est la question qui revient le plus souvent. La constitution est écrite **une seule fois pour le projet**. Tout le
reste — la spécification, le plan, les tâches — existe **en un exemplaire par fonctionnalité**, dans son propre
dossier numéroté :

```
mon-projet/
├── .specify/
│   └── memory/
│       └── constitution.md        ← une seule, pour tout le projet
├── specs/
│   ├── 001-code-promo/
│   │   ├── spec.md                ← quoi et pourquoi, pour CETTE fonctionnalité
│   │   ├── plan.md                ← comment, pour CETTE fonctionnalité
│   │   └── tasks.md               ← les tâches, pour CETTE fonctionnalité
│   └── 002-frais-de-retard/
│       ├── spec.md                ← une autre fonctionnalité, son propre trio
│       ├── plan.md
│       └── tasks.md
├── AGENTS.md                      ← hors de Spec Kit (voir plus bas)
└── …                              ← le code
```

Autrement dit : vous lancez `/speckit-constitution` une fois, puis vous reprenez le cycle
**specify → clarify → plan → tasks → implement** pour chaque nouvelle fonctionnalité. Le numéro (`001`, `002`, …)
est attribué tout seul, et Spec Kit crée en même temps une branche Git du même nom.

::: tip Pourquoi pas un seul gros plan ?
Pour la même raison qu'on ne fait pas une seule grosse pull request. Un plan par fonctionnalité se relit d'un coup,
se jette si la fonctionnalité est abandonnée, et reste lisible six mois plus tard à côté de la spécification qui l'a
produit. Un plan global redeviendrait le cahier des charges de 1975.
:::

### À quoi ressemblent les tâches

Pour le code promo, un extrait de `tasks.md` ressemblerait à ceci :

```markdown
## Phase 3: User Story 1 - Appliquer un code promo (Priority: P1)

- [ ] T004 [P] [US1] Tests de AppliquerCode (rabais, minimum, expiration) dans Boutique.Tests/PanierTests.cs
- [ ] T005 [P] [US1] Classe CodePromo dans Boutique/CodePromo.cs
- [ ] T006 [US1] Méthode Panier.AppliquerCode dans Boutique/Panier.cs (fait passer T004)
```

`T004` est le numéro de la tâche, `[US1]` le récit auquel elle appartient, et `[P]` signale une tâche qui peut se faire
**en parallèle** d'une autre : elle touche d'autres fichiers et ne dépend d'aucune tâche pas encore faite. Chaque
tâche est assez petite pour être relue d'un coup d'œil.

::: info Spec Kit est fait de skills
Dans Copilot, chaque commande est un **skill** installé dans `.github/skills/speckit-…/SKILL.md`. Vous écrirez les
vôtres à la séance 4. Ouvrez-en un : ce sont des instructions en Markdown, rien de plus.
:::

### La constitution et le fichier d'instructions

Les deux fichiers se ressemblent : une liste de règles, en Markdown, à la racine du projet. Ce sont pourtant deux
objets de nature différente, et les confondre coûte cher.

**Ils ne viennent pas du même monde.** `AGENTS.md` est une convention des agents de codage : Copilot le lit parce
que c'est son habitude, dans ce dépôt comme dans n'importe quel autre, que Spec Kit soit installé ou non. La
constitution, elle, n'existe que parce que Spec Kit la crée et s'en sert. Cherchez « AGENTS.md » dans la
documentation de Spec Kit : vous ne trouverez rien. Spec Kit ignore jusqu'à son existence.

**Et surtout : la constitution est vérifiée, `AGENTS.md` ne l'est pas.** C'est la différence qui compte en
pratique. Ouvrez n'importe quel `plan.md` produit par Spec Kit : il contient une section **Constitution Check**,
marquée comme une barrière à franchir *avant* la phase de recherche, puis *revérifiée* après la conception. Et si
le plan enfreint quand même un principe, il doit le justifier par écrit dans une section **Complexity Tracking**.

Rien de tel pour `AGENTS.md`. Son contenu est envoyé à l'agent, qui en fait ce qu'il veut — c'est tout le propos de
la séance 2 : une instruction déplace les probabilités, elle ne contraint rien. La constitution, elle, est une
question posée à chaque plan, avec une réponse écrite dans le dépôt.

| | `AGENTS.md` | Constitution |
|---|---|---|
| D'où ça vient | L'agent de codage. Existe sans Spec Kit. | Spec Kit. N'existe pas sans lui. |
| Qui le lit, quand | L'agent, à **chaque requête**, même pour corriger une faute de frappe. | Spec Kit, quand il **produit ou vérifie un plan**. |
| Ce que ça répond | « Comment je travaille dans ce dépôt ? » | « Ce plan est-il acceptable ? » |
| Ce qui arrive si c'est enfreint | Rien. Vous le découvrez en relisant le diff. | Le *Constitution Check* échoue, ou la dérogation est écrite noir sur blanc. |
| Portée | Mécanique, propre au dépôt. | Des principes, qui survivraient à une réécriture complète du code. |

**Pour trancher où va une ligne**, posez-vous une seule question : *est-ce que cette phrase pourrait me faire
refuser un plan ?*

| La ligne | Où elle va | Pourquoi |
|---|---|---|
| « Compiler : `dotnet build`, tester : `dotnet test`. » | `AGENTS.md` | Ça ne juge aucun plan. C'est de la mécanique, et l'agent en a besoin tout le temps. |
| « Chaque règle de calcul est couverte par un test écrit avant le code. » | Constitution | Un plan qui met les tests après échoue à ce principe. C'est un critère de jugement. |
| « Les montants sont des `decimal`, jamais des `double`. » | `AGENTS.md` | Une convention d'écriture. Un plan ne descend pas à ce niveau de détail. |
| « La solution la plus simple qui respecte la spécification. » | Constitution | Sert précisément à refuser un plan qui ajoute trois couches d'abstraction. |
| « Ne réécris pas le vieux module sans qu'on te le demande. » | `AGENTS.md` | Une consigne de comportement, pas un principe de conception. |

Ne recopiez pas l'un dans l'autre, et surtout, qu'ils ne se contredisent pas : un agent qui reçoit deux règles
contraires en choisit une, et pas forcément la bonne.

### Ce qui reste votre travail

Spec Kit ne prend aucune décision à votre place, il les rend visibles. Un plan généré à partir d'une spécification
bâclée est un plan bâclé, bien présenté. Les fichiers de Spec Kit sont longs : la tentation de les accepter sans les
lire est forte. C'est exactement là que les décisions passent inaperçues.

## 5. Activité : les frais de retard de la bibliothèque

Vous travaillez **en équipe de deux**, sur un petit projet neuf : une bibliothèque de classes C# et ses tests, sans
interface. La responsable de la bibliothèque du cégep vous écrit :

> « Le système devrait calculer les frais de retard tout seul. En gros, c'est 25 cents par jour, mais il y a des
> exceptions, je vous expliquerai. Et les portables, c'est pas pareil. »

**L'enseignant joue la responsable.** Les questions d'affaires, posez-les-lui : elle répondra comme une vraie cliente,
avec ses hésitations.

### Étape 1 : installer Spec Kit (5 min)

Spec Kit s'installe avec **uv**, un gestionnaire d'outils Python. Dans un terminal :

```powershell
winget install astral-sh.uv
```

Fermez le terminal et ouvrez-en un nouveau, pour qu'il trouve la commande `uv`. Installez ensuite Spec Kit et
vérifiez qu'il répond :

```powershell
uv tool install specify-cli
specify version
```

Si `specify version` affiche un numéro de version, Spec Kit est prêt.

### Étape 2 : créer le projet et y ajouter Spec Kit (10 min)

Dans le dossier où vous rangez vos projets, créez le projet :

```powershell
mkdir FraisRetard
cd FraisRetard
git init
dotnet new gitignore
dotnet new sln
dotnet new classlib -o FraisRetard
dotnet new xunit -o FraisRetard.Tests
dotnet sln add FraisRetard FraisRetard.Tests
dotnet add FraisRetard.Tests reference FraisRetard
dotnet test
git add -A
git commit -m "Projet de départ"
```

Ajoutez ensuite Spec Kit, puis commitez :

```powershell
specify init --here --force --integration copilot --script ps
git add -A
git commit -m "Ajouter Spec Kit"
```

`--force` confirme l'installation dans un dossier qui n'est pas vide. Ouvrez le dossier dans VS Code (`code .`),
ouvrez une **nouvelle conversation** en mode **Agent** et tapez `/speckit` : les commandes doivent apparaître dans la
liste.

### Étape 3 : la constitution (10 min)

Lancez `/speckit-constitution` en donnant vos principes. Par exemple :

> /speckit-constitution Bibliothèque de classes C# en .NET 10, testée avec xUnit. Principes : chaque règle de calcul est
> couverte par un test écrit avant le code et vu en échec ; le code n'utilise jamais DateTime.Now, la date est toujours
> un paramètre ; aucun paquet NuGet ajouté ; la solution la plus simple qui respecte la spécification ; dotnet test
> doit réussir avant qu'une tâche soit terminée. Les documents de spécification sont rédigés en français. Garde le
> fichier court.

Relisez `.specify/memory/constitution.md`. Retirez ce que vous n'avez pas demandé, puis commitez.

### Étape 4 : la spécification (15 min)

Lancez `/speckit-specify` avec la demande de la responsable, telle quelle, et ce qu'elle veut obtenir :

> /speckit-specify La responsable de la bibliothèque veut que le système calcule les frais de retard d'un document
> rendu en retard. Voici son message : « … ».

L'agent crée `specs/001-…/spec.md`. Lisez-le **en entier** et cherchez :

- les marqueurs `[NEEDS CLARIFICATION]` : les questions que l'agent a vues ;
- la section des **hypothèses** (*Assumptions*) : les décisions que l'agent a prises **sans vous les poser**. Pour
  chacune : est-ce une décision d'affaires ? Si oui, elle doit être confirmée par la responsable ;
- tout mot technique (classe, méthode, type) : il n'a rien à faire là.

Votre spécification doit trancher au minimum ces questions :

- Les fins de semaine et les jours où la bibliothèque est fermée comptent-ils ?
- Y a-t-il un délai de grâce ? Un maximum de frais par document ?
- Les portables : par jour, par heure ? Combien ?
- Tout le monde paie-t-il ? Le personnel ? Les étudiants ?
- Que vaut un document rendu en avance, ou le jour même ?

### Étape 5 : clarifier avec la responsable (15 min)

Lancez `/speckit-clarify`. L'agent pose au plus cinq questions, une à la fois, souvent avec une réponse recommandée.

- Une question **technique** : répondez vous-mêmes.
- Une question **d'affaires** : levez la main et posez-la à la responsable. Ne prenez pas la recommandation de l'agent
  sans la lui soumettre.

Pour chaque règle obtenue, ajoutez un scénario chiffré : « Étant donné un livre rendu avec 3 jours de retard, quand on
calcule les frais, alors ils sont de … ». Quand les réponses sont dans la section `Clarifications`, vérifiez que le
reste de la spécification a été mis à jour en conséquence, puis commitez.

### Étape 6 : révision par une autre équipe (10 min)

Changez de poste avec une autre équipe pour 10 minutes. Lisez leur spécification et écrivez vos remarques dans un
fichier `revision.md`, dans leur dossier `specs/001-…/` :

- Chaque scénario peut-il devenir un test ? Lequel ne le pourrait pas ?
- Les questions de l'étape 4 sont-elles toutes tranchées ? Laquelle manque ?
- Reste-t-il un mot technique ?
- Qu'est-ce qui est hors portée ? Est-ce dit ?

Comparez aussi leurs règles aux vôtres : si elles diffèrent, l'une des deux équipes a pris une décision sans la
responsable.

De retour à votre poste, corrigez votre spécification à partir de leurs remarques et commitez le tout.

### Étape 7 : le plan et les tâches (10 min)

Lancez `/speckit-plan`. C'est maintenant que vous donnez le **comment** :

> /speckit-plan C# .NET 10, bibliothèque de classes FraisRetard, tests xUnit dans FraisRetard.Tests. Aucune interface,
> aucune base de données. Les jours de fermeture de la bibliothèque sont fournis en paramètre.

Relisez `plan.md` :

- La vérification de la constitution (*Constitution Check*) est-elle réussie ?
- Les classes prévues vous semblent-elles nécessaires ? Le plan ajoute-t-il un paquet ?
- Le plan respecte-t-il **toutes** les décisions de la spécification ?

Lancez ensuite `/speckit-tasks`, puis lisez `tasks.md`. Si vous n'y voyez aucune tâche de test, ou si les tests
viennent après le code, votre constitution n'a pas fait son travail : corrigez-la, puis régénérez les tâches. Commitez.

### Étape 8 : implémenter, tâche par tâche (15 min)

Ne lancez pas `/speckit-implement` sur tout `tasks.md` d'un coup : vous obtiendriez beaucoup de code à relire en une
fois. Avancez par petits groupes de tâches :

> /speckit-implement Seulement les tâches T001 à T004, puis arrête-toi.

Après chaque groupe : `dotnet test`, relecture du diff, puis un commit. Si les tests ont été commités avant le code,
vérifiez que l'agent ne les a pas modifiés pour les faire passer :

```powershell
git diff HEAD -- FraisRetard.Tests
```

Avant de commiter le code, cette commande ne doit rien afficher.

::: warning Le besoin change
Vers la fin de l'activité, la responsable vous enverra une nouvelle règle. Ne demandez pas à l'agent de modifier le
code. Modifiez **d'abord** la spécification, puis le plan et les tâches touchés, puis les tests, puis le code. Sinon, la
spécification ment, et le prochain agent qui la lira refera l'ancienne règle.
:::

Rien à remettre : tout se termine en classe. Si vous voulez garder votre travail, poussez le dossier dans un dépôt
GitHub avant de partir.

## 6. Bilan

<QuizRapide titre="Bilan de la séance" :questions="bilan" />

## Notions à retenir

- Une spécification oblige à prendre les décisions d'affaires. Sans elle, l'IA les prend à votre place, sans vous le
  dire, et le code compile quand même.
- Une décision d'affaires revient au client ; une décision technique, à l'équipe. La première va dans la
  spécification, la seconde dans le plan.
- La spécification dit **quoi** et **pourquoi**, jamais **comment**. Le client doit pouvoir la relire.
- Un critère d'acceptation est vérifiable : on peut en faire un test. Étant donné, quand, alors, avec de vraies
  valeurs.
- L'IA est meilleure pour poser les questions que pour répondre aux questions d'affaires. Sa réponse recommandée est
  une hypothèse.
- Spécification, plan, tâches, code : chaque étape se relit avant la suivante, parce qu'une erreur coûte plus cher à
  chaque étape.
- La spécification est le contrat entre le client, vous et l'agent. Quand le besoin change, on modifie la spécification
  d'abord.
