---
outline: [2, 3]
---

<script setup>
const quelElementManque = [
  {
    question: "Quel élément manque à ce prompt ?",
    code: "Ajoute une méthode qui dit combien de cours l'étudiant doit reprendre, pour qu'il le voie d'un coup d'œil. N'ajoute aucun paquet. Le programme doit s'exécuter et les quatre vérifications doivent réussir.",
    choix: ["Objectif", "Contexte", "Contraintes", "Critères de réussite"],
    bonne: 1,
    explication: "Quel fichier, quelle classe, et qu'est-ce qu'un cours « à reprendre » ? La note de passage est dans le code, mais rien ne dit à l'agent d'aller la lire. Il va chercher, ou deviner.",
  },
  {
    question: "Et à celle-ci ?",
    code: "bulletin.cs contient une classe Bulletin, avec les notes dans un Dictionary et une note de passage à 60. N'ajoute aucun paquet NuGet. Les quatre vérifications doivent réussir.",
    choix: ["Objectif", "Contexte", "Contraintes", "Critères de réussite"],
    bonne: 0,
    explication: "Tout le contexte est là, mais rien ne dit ce qu'il faut faire ni pourquoi.",
  },
  {
    question: "Et à celle-ci ?",
    code: "Dans bulletin.cs, ajoute à Bulletin une méthode qui compte les cours à reprendre, pour que l'étudiant le voie d'un coup d'œil. Ajoute une vérification pour le cas où aucun cours n'est en échec.",
    choix: ["Objectif", "Contexte", "Contraintes", "Critères de réussite"],
    bonne: 2,
    explication: "Rien n'interdit d'ajouter un paquet, de réécrire la classe au passage, ou de modifier les vérifications existantes. L'agent prendra le chemin le plus court, pas forcément le vôtre.",
  },
  {
    question: "Et à la dernière ?",
    code: "Dans bulletin.cs, ajoute à Bulletin une méthode qui compte les cours à reprendre, pour que l'étudiant le voie d'un coup d'œil. N'ajoute aucun paquet et ne touche pas aux vérifications existantes.",
    choix: ["Objectif", "Contexte", "Contraintes", "Critères de réussite"],
    bonne: 3,
    explication: "Comment l'agent sait-il qu'il a fini ? Sans critère vérifiable — ici, « dotnet run bulletin.cs affiche RÉUSSI partout » — il s'arrête quand le code « a l'air bon ».",
  },
];

const bilan = [
  {
    question: "Vous posez deux fois exactement la même question à Copilot et obtenez deux réponses différentes. Pourquoi ?",
    choix: [
      "Votre deuxième question n'était pas formulée exactement de la même façon.",
      "Le modèle a été mis à jour entre vos deux requêtes.",
      "Chaque token est tiré au sort parmi plusieurs suites probables.",
      "Le contexte envoyé n'était pas identique les deux fois.",
    ],
    bonne: 2,
    explication: "Les trois autres arrivent pour vrai, et brouillent souvent les pistes. Mais même avec un contexte identique au caractère près et la même version du modèle, deux générations diffèrent : la température n'est pas à zéro, et chaque token est un tirage.",
  },
  {
    question: "Copilot propose etudiants.RemoveWhere(...) sur une List<Etudiant>, avec assurance. La méthode n'existe pas. Qu'est-ce qui explique l'assurance ?",
    choix: [
      "Pour le modèle, une méthode fausse ressemble à une vraie.",
      "Le modèle a confondu List<T> avec HashSet<T>, qui l'a bien.",
      "Le modèle a recopié du code écrit dans un autre langage.",
      "Le modèle s'appuie sur une documentation de .NET périmée.",
    ],
    bonne: 0,
    explication: "Les deux options du milieu expliquent souvent d'où vient le nom : RemoveWhere existe bel et bien sur HashSet<T>, et beaucoup d'inventions viennent d'un autre langage. Mais elles n'expliquent pas l'assurance. Il n'y a aucune étape de vérification dans la génération, et aucune documentation consultée : une méthode qui n'existe pas se présente exactement comme une qui existe.",
  },
  {
    question: "Après deux heures dans la même conversation, l'agent ne respecte plus une consigne donnée au début. L'explication la plus probable ?",
    choix: [
      "Le modèle se souvient mal au-delà d'un certain nombre d'échanges.",
      "La consigne était dans un fichier joint qui s'est détaché.",
      "Une consigne ne vaut que pour la réponse qui la suit.",
      "Le contexte s'est rempli : la consigne y pèse de moins en moins.",
    ],
    bonne: 3,
    explication: "Ce n'est pas un nombre de tours, c'est une proportion : plus la fenêtre se remplit, moins chaque consigne pèse, et la dégradation commence vers 40 %. Un fichier détaché ferait disparaître la consigne d'un coup, pas se déliter peu à peu. Et la consigne est toujours là — c'est justement le problème : elle y est, mais noyée.",
  },
  {
    question: "Qu'est-ce qui distingue un agent d'un chat ?",
    choix: [
      "Il garde en mémoire vos conversations précédentes.",
      "Il utilise des outils, en boucle, jusqu'à l'objectif.",
      "Il tourne sur un modèle plus gros et plus récent que le chat.",
      "Il a été entraîné spécialement pour écrire du code.",
    ],
    bonne: 1,
    explication: "Le modèle peut être exactement le même que dans le chat : c'est vous qui le choisissez, dans le même menu. Il n'a pas plus de mémoire non plus — entre deux requêtes, tout est réenvoyé. Ce qui change, c'est qu'on lui donne des outils et qu'on le laisse tourner.",
  },
  {
    question: "L'agent annonce : « Tous les tests passent, le problème est corrigé. » Que faites-vous ?",
    choix: [
      "Je relance les tests moi-même, puis je fais le commit.",
      "Je lui demande de résumer ce qu'il a changé.",
      "Je relis le diff avant de faire quoi que ce soit.",
      "Je commite : le pipeline attrapera un problème.",
    ],
    bonne: 2,
    explication: "Relancer les tests ne vous apprend rien que l'agent n'ait déjà vu, et surtout pas qu'il en a modifié un pour le faire passer. Le pipeline non plus : il exécute les mêmes tests affaiblis. Un résumé, c'est sa version des faits. Seul le diff montre ce qui a changé pour vrai.",
  },
];
</script>

# Séance 1 — Comprendre la machine et bien formuler son prompt

**Lundi 30 novembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- expliquer ce qu'est un **token**, une **fenêtre de contexte**, et pourquoi un modèle peut répondre avec assurance
  quelque chose de faux ;
- distinguer un **chat** d'un **agent** (un modèle, des outils et une boucle) ;
- rédiger un prompt qui donne l'**objectif**, le **contexte**, les **contraintes** et les **critères de réussite** ;
- utiliser **Git** comme filet de sécurité quand un agent modifie votre code.

## Avant la séance

- Votre demande **GitHub Education** est approuvée et **Copilot** est activé sur votre compte.
- **Visual Studio 2026** et le **SDK .NET 10** sont installés (`dotnet --list-sdks`).

::: info Rien à installer d'autre, rien à remettre
Tout le cours se fait sur de petits exemples d'une page, dans un dossier de travail que vous jetterez à la fin. Aucun
projet à reprendre, aucun travail à terminer à la maison.
:::

## Déroulement

| Durée | Activité |
|---|---|
| 40 min | [**Diagnostic**](#_1-diagnostic-comme-d-habitude) : corriger un bogue comme vous le faites d'habitude. |
| 40 min | [**Ce qu'il y a dans la boîte**](#_2-ce-qu-il-y-a-dans-la-boite) : tokens, contexte, hallucinations, chat ou agent. |
| 10 min | Pause |
| 30 min | [**Anatomie d'un bon prompt**](#_3-anatomie-d-un-bon-prompt), à partir de vos propres requêtes. |
| 50 min | [**Activité**](#_4-activite-copilot-en-mode-agent) : Copilot en mode Agent. |
| 10 min | [**Bilan**](#_5-bilan) |

## 1. Diagnostic : comme d'habitude

On commence par vous regarder travailler **sans rien changer à vos habitudes**. Il n'y a pas de bonne ou de mauvaise
façon de faire : c'est votre point de départ, et on y reviendra à la séance 4.

### Préparer le dossier de travail (5 min)

Dans un terminal, quelque part où vous rangez vos essais :

```powershell
mkdir ia101
cd ia101
git init
code .
```

Créez dans ce dossier un fichier `bulletin.cs` et collez-y ceci. Pas de solution, pas de projet, pas de dépôt à
cloner : **un seul fichier**.

```csharp
// bulletin.cs — exécuter avec : dotnet run bulletin.cs

using System;
using System.Collections.Generic;
using System.Linq;

var bulletin = new Bulletin();
bulletin.Ajouter("Programmation 3", 85);
bulletin.Ajouter("Base de données", 60);
bulletin.Ajouter("Mathématiques", 54);

Verifie("Une note de 85 est une réussite", true, bulletin.EstReussi("Programmation 3"));
Verifie("Une note de 60 est une réussite", true, bulletin.EstReussi("Base de données"));
Verifie("Une note de 54 est un échec", false, bulletin.EstReussi("Mathématiques"));
Verifie("La moyenne des trois cours est 66,3", 66.3, Math.Round(bulletin.Moyenne(), 1));

static void Verifie(string nom, object attendu, object obtenu)
{
    bool ok = Equals(attendu, obtenu);
    Console.WriteLine(ok ? $"RÉUSSI  {nom}" : $"ÉCHEC   {nom} (attendu {attendu}, obtenu {obtenu})");
    if (!ok) Environment.ExitCode = 1;
}

class Bulletin
{
    const int NotePassage = 60;
    readonly Dictionary<string, int> _notes = new();

    public void Ajouter(string cours, int note) => _notes[cours] = note;

    public bool EstReussi(string cours) => _notes[cours] > NotePassage;

    public double Moyenne() => _notes.Values.Average();
}
```

Un fichier `.cs` s'exécute seul depuis .NET 10, sans projet ni solution :

```powershell
dotnet run bulletin.cs
```

Les quatre lignes `Verifie` sont nos tests : chacune affiche `RÉUSSI` ou `ÉCHEC`. Faites tout de suite un premier
commit, pour pouvoir revenir ici quoi qu'il arrive :

```powershell
git add -A
git commit -m "Point de départ"
```

### Le bogue (35 min)

Une des quatre vérifications échoue. Trouvez pourquoi et corrigez **le code**, avec l'IA, **comme vous le faites
d'habitude**.

Pendant que vous travaillez, notez tout dans un fichier `diagnostic.md`, dans le même dossier :

```markdown
# Diagnostic — séance 1

- Heure de début :
- Heure de fin :
- Outil(s) utilisé(s) :

## Mes requêtes, dans l'ordre (copiées telles quelles)

1.
2.

## Bilan

- Problème trouvé et corrigé ? oui / non / pas sûr
- Ai-je lu tout le code proposé avant de l'accepter ? oui / non / en partie
- Comment je sais que c'est corrigé :
```

::: tip Pourquoi garder vos requêtes ?
Vous allez les analyser dans une heure, et reprendre le même problème à la séance 4 pour voir le chemin parcouru.
Gardez `diagnostic.md` jusque-là.
:::

## 2. Ce qu'il y a dans la boîte

### Le jeu du mot suivant

<div class="illustration">
  <img src="/images/seance-01/clavier.svg" alt="Clavier de cellulaire qui suggère « fois » après « Il était une »" width="220" />
  <div>

Complétez à voix haute : **« Il était une… »**

Votre cellulaire fait la même chose depuis des années. Un grand modèle de langage (LLM) aussi, mais en beaucoup plus
gros : il a lu une immense quantité de texte et de code, et il a appris **quelle suite est probable** après n'importe
quel début.

Il ne cherche pas la bonne réponse, il **prédit la suite la plus vraisemblable**, puis recommence avec un mot de plus.

  </div>
</div>

<NextTokenDemo />

**Mini-exercice (3 min)**

1. Choisissez « La capitale de l'Australie est », réglez la température à **0** et générez 20 fois. Puis à **1,5**.
   Qu'est-ce qui change ?
2. À température normale, le modèle répond « Sydney » environ une fois sur cinq. A-t-il l'air moins sûr de lui quand il
   se trompe ?
3. Pourquoi la même question posée deux fois à Copilot donne-t-elle deux réponses différentes ?

### Les tokens

Le modèle ne lit pas des lettres ni des mots, mais des **tokens** : des morceaux de texte d'environ 3 à 4 caractères
en anglais. Tout se compte en tokens : ce que le modèle peut lire, ce qu'il peut écrire, et ce que ça coûte.

**Mini-exercice : devinez (3 min)**

<TokenGuess />

**Explorez (3 min)** : tapez ce que vous voulez dans le découpeur, ou essayez les exemples.

<TokenExplorer />

**Questions**

1. Pourquoi le français coûte-t-il plus de tokens que l'anglais ?
2. Avec le bouton **Nombre**, regardez comment `12345678` est découpé. Qu'est-ce que ça laisse deviner sur la capacité
   d'un modèle à calculer ?
3. Changez de découpeur (GPT-4 au lieu de GPT-4o) sur la phrase en français et sur les émojis. Que remarquez-vous ?

::: details Réponse 1 : le français et l'anglais
Le découpeur est construit à partir des textes d'entraînement du modèle, surtout en anglais. Les suites de lettres les
plus fréquentes deviennent un seul token : `internship` et `coordinator` sont chacun un token. Les mots français, moins
fréquents dans ces textes, sont coupés en morceaux : `coord` `onn` `atrice`, `jum` `elle`.

Même idée, 16 tokens en français contre 9 en anglais. En français, vos requêtes coûtent donc plus cher, remplissent la
fenêtre de contexte plus vite et prennent un peu plus de temps à générer. Ce n'est pas une raison pour écrire en
anglais, mais c'est un coût à connaître.
:::

::: details Réponse 2 : les nombres
`12345678` devient `123` `456` `78` : des blocs d'au plus trois chiffres. L'année `2026` devient `202` `6`.

Le modèle ne voit ni les chiffres un par un ni leur position (unités, dizaines, centaines). Pour lui, `456` est un
symbole, comme un mot. Quand il « calcule », il prédit une suite plausible au lieu d'appliquer l'algorithme de
l'addition. Il réussit souvent avec de petits nombres courants, mais peut se tromper avec assurance sur de longs
nombres.

En pratique : pour un calcul, demandez à l'agent d'**écrire et d'exécuter du code**, plutôt que de calculer de tête.
:::

::: details Réponse 3 : deux découpeurs
Avec le découpeur de GPT-4, la phrase en français passe de 16 à 20 tokens, et les émojis de 8 à 12. Le découpeur plus
récent connaît environ deux fois plus de tokens (environ 200 000 au lieu de 100 000) : il peut garder plus de mots et de
caractères entiers, surtout dans les langues autres que l'anglais.

Chaque modèle a son propre découpeur : le même texte n'a pas le même coût d'un modèle à l'autre.
:::

::: info À retenir
Chaque modèle a son propre découpeur. Le nombre exact change, mais l'ordre de grandeur reste : environ 4 caractères
par token pour du texte courant.
:::

### La fenêtre de contexte

Le modèle n'a **aucune mémoire** entre deux requêtes. À chaque fois, l'outil lui renvoie tout ce qu'il doit savoir :
ses consignes, la conversation, les fichiers ouverts, votre question. Cet ensemble s'appelle le **contexte**, et sa
taille maximale, la **fenêtre de contexte**.

<ContextWindow />

**Mini-exercice (3 min)**

1. Avec la fenêtre de 32 000 tokens, posez votre question, ajoutez un fichier de code, collez la documentation
   d'EF Core, puis ajoutez tout le dossier du projet. Que devient votre question ? Essayez ensuite le journal
   d'exécution.
2. Passez à 128 000. Combien d'éléments pouvez-vous ajouter avant le premier débordement ?
3. Regardez le compteur « Tokens envoyés au total ». Pourquoi une longue conversation coûte-t-elle de plus en plus cher ?

### La dumb zone

Un modèle n'attend pas que la fenêtre soit pleine pour se dégrader. Plus elle se remplit, moins il est fiable : il
suit moins bien vos consignes, oublie des détails, répète une erreur déjà corrigée ou tourne en rond. Les praticiens
appellent cette zone la **dumb zone**. La règle empirique la plus répandue la situe **à partir d'environ 40 %** de la
fenêtre. Ce n'est pas une limite exacte : elle varie selon le modèle et la tâche.

Pourquoi ?

- Le modèle doit répartir son **attention** sur tout ce qu'il a reçu. Plus il y a de texte, moins chaque consigne pèse.
- Ce qui est **au milieu** d'un long contexte est moins bien utilisé que ce qui est au début ou à la fin.
- Une longue conversation accumule les **essais ratés**, les erreurs collées et les consignes qui se contredisent. Le
  modèle prend tout ça au sérieux.

| Symptôme | Ce qu'il faut faire |
|---|---|
| L'agent oublie une consigne donnée au début. | Recommencer dans une **conversation neuve**, avec la consigne dans le prompt. |
| Il refait une erreur déjà corrigée, ou tourne en rond. | Demander un **résumé** de ce qui est acquis, puis repartir à neuf avec ce résumé. |
| Il s'égare dans des fichiers sans rapport. | Lui donner **les bons fichiers**, pas toute la solution. |

::: tip Une conversation, une tâche
Quand une tâche est finie, commencez une nouvelle conversation pour la suivante. Donnez à l'agent **le bon** contexte,
pas **tout** le contexte.
:::

**Mini-exercice (2 min)** : retournez à la démo de la fenêtre de contexte. Avec 32 000 tokens, quel élément vous fait
entrer dans la dumb zone ? Avec 128 000, tout le dossier du projet vous y fait-il entrer ? Et le journal
d'exécution ?

::: details Réponse
Avec 32 000 tokens, la dumb zone commence vers 12 800 tokens : c'est la documentation d'EF Core qui vous y fait
entrer. Avec 128 000, elle commence vers 51 200 : tout le dossier du projet (environ 20 500 tokens) n'y suffit pas,
mais le journal d'exécution (60 000), oui.
:::

### Quand le modèle invente

Un modèle produit la suite la plus **plausible**, pas la plus **vraie**. Quand il ne sait pas, il ne se tait pas : il
invente quelque chose qui a l'air juste, avec la même assurance que le reste. On appelle ça une **hallucination**.

<VraiOuInvente />

Les hallucinations les plus dangereuses ne sont pas les plus folles : ce sont celles qui **ressemblent** à du vrai code.
Une méthode qui existe sur un type voisin, un paquet NuGet au nom crédible, une option de configuration qui « devrait »
exister. Le compilateur attrape les premières ; pour un paquet inventé, des pirates publient parfois un vrai paquet
malveillant sous ce nom.

### Chat ou agent ?

Un **chat** répond à votre message, puis attend. Un **agent**, c'est un modèle à qui on donne des **outils** (lire un
fichier, chercher, modifier, exécuter une commande) et qu'on laisse travailler **en boucle** jusqu'à ce que
l'objectif soit atteint.

<AgentLoop />

**Mini-exercice (2 min)** : pendant le diagnostic, combien de fois avez-vous fait la boucle à la main (copier,
coller, compiler, recoller l'erreur) ?

Dans Copilot, ce choix se fait dans la fenêtre de chat :

| Mode | Ce qu'il fait | Quand l'utiliser |
|---|---|---|
| **Ask** | Répond à vos questions, sans toucher à vos fichiers. | Comprendre du code, explorer une idée. |
| **Agent** | Lit, cherche, modifie des fichiers et exécute des commandes, en boucle. | Réaliser une tâche complète et vérifiable. |

### Choisir son modèle

Copilot vous laisse choisir parmi plusieurs modèles. Certains comptent comme des **requêtes premium** : chaque
utilisation est retirée d'un quota mensuel, parfois multipliée selon le modèle. Consultez les paramètres Copilot de
votre compte GitHub pour connaître votre quota.

- Une question simple ou une petite modification : un modèle rapide suffit.
- Une tâche longue en mode Agent, du débogage difficile : un modèle plus puissant vaut la requête premium.
- Si un modèle tourne en rond, changer de modèle ou repartir d'une conversation neuve aide souvent.

## 3. Anatomie d'un bon prompt

Un bon prompt répond à quatre questions. Activez-les une à une pour le voir se construire :

<PromptBuilder />

**Exercice : qu'est-ce qui manque ? (5 min)**

<QuizRapide titre="Qu'est-ce qui manque ?" :questions="quelElementManque" />

**Exercice : vos propres requêtes (15 min)**

1. Ouvrez votre `diagnostic.md`. Pour chaque requête, cochez dans la marge les éléments présents :
   **O**bjectif, **C**ontexte, **C**ontraintes, **R**éussite.
2. Choisissez votre requête la plus faible et réécrivez-la avec les quatre éléments, sous une section
   `## Requête réécrite`.
3. Échangez avec votre voisin : lisez sa requête réécrite. Sauriez-vous faire la tâche **sans lui poser de question** ?
   Sinon, il manque encore quelque chose.

## 4. Activité : Copilot en mode Agent

Même dossier, même fichier. Ouvrez le chat de Copilot et repérez le sélecteur de mode (**Ask** ou **Agent**).

### Étape 1 : comprendre avant de modifier (10 min)

En mode **Ask**, demandez à l'agent d'expliquer le fichier **sans y toucher** :

> Explique-moi ce que fait bulletin.cs : à quoi sert chaque méthode de Bulletin, et ce que vérifie chacune des quatre
> lignes Verifie. Ne modifie aucun fichier.

Comparez sa réponse à votre propre lecture du code. A-t-il raison sur tout ? Dit-il quelque chose que vous n'aviez
pas vu ? Dit-il quelque chose de faux avec assurance ?

### Étape 2 : une vraie demande, en mode Agent (20 min)

Passez en mode **Agent**, dans une **nouvelle conversation**. La demande du client :

> « Les cours ne valent pas tous la même chose. Chaque cours a un nombre d'unités, et la moyenne doit en tenir
> compte. »

Rédigez votre prompt avec les quatre éléments. Les contraintes et les critères comptent autant que le reste :

- `dotnet run bulletin.cs` doit afficher `RÉUSSI` sur les quatre lignes ;
- les quatre vérifications existantes ne doivent **pas** être modifiées ;
- aucun paquet ajouté.

::: warning Ne jamais affaiblir un test
Les trois cours du fichier valent le même nombre d'unités : la moyenne doit donc rester 66,3. Un agent pressé
changera plutôt la valeur attendue dans la vérification. C'est la fraude la plus courante, et la plus facile à rater
en relisant vite.
:::

### Étape 3 : relire, puis commit (15 min)

```powershell
git diff
dotnet run bulletin.cs
```

- Quelles lignes ont changé ? Est-ce que chacune avait une raison de changer ?
- Les quatre lignes `Verifie` sont-elles intactes ? Comparez-les à celles du début de la séance.
- La méthode `Ajouter` accepte-t-elle encore un appel sans unités, ou l'agent a-t-il cassé les trois appels existants ?

Faites un commit avec un message qui explique **ce qui** a changé et **pourquoi**.

::: tip Git, votre filet de sécurité
Faites un commit **avant** de lancer l'agent sur une tâche. S'il part dans la mauvaise direction, `git restore .`
efface tout et vous recommencez avec un meilleur prompt. Ça vaut même pour un fichier que vous jetterez ce soir.
:::

### Étape 4 : ce qui a changé dans votre façon de faire (5 min)

Relisez les requêtes notées pendant le diagnostic, puis celle de l'étape 2. Ajoutez une section à `diagnostic.md` :
qu'est-ce qui manquait à vos premières requêtes ? Gardez le fichier : on y revient à la séance 4.

## 5. Bilan

<QuizRapide titre="Bilan de la séance" :questions="bilan" />

## Notions à retenir

- Un modèle prédit la suite d'un texte, token par token ; ses réponses ne sont pas déterministes.
- Tout ce que le modèle « sait » de votre projet est dans sa fenêtre de contexte. Ce qui n'y est pas, il le devine.
- Un modèle produit du plausible, pas du vrai : le compilateur, les tests et vos yeux vérifient.
- Un agent, c'est un modèle, des outils et une boucle. Il vous reste toujours la dernière étape : vérifier.
- Un bon prompt dit **quoi**, **pourquoi**, **avec quelles contraintes** et **comment savoir que c'est réussi**.
- Petits commits fréquents : on peut toujours revenir en arrière.
