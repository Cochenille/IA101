---
outline: [2, 3]
---

<script setup>
const garderOuRetirer = [
  {
    question: "Cette ligne a-t-elle sa place dans le fichier d'instructions ?",
    code: "Tu es un développeur C# senior, rigoureux et méticuleux.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 2,
    explication: "Le rôle ne dit rien de votre code. Ce qui change le résultat, c'est ce que l'agent voit et ce qu'il peut vérifier, pas le personnage qu'on lui attribue. Si vous voulez de la rigueur, donnez-lui une commande à lancer.",
  },
  {
    question: "Et celle-ci ?",
    code: "Ne modifie jamais une vérification existante.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 1,
    explication: "L'intention est bonne, la règle est fausse : une vérification doit parfois changer, quand la règle d'affaires change. Écrite comme ça, elle finira par vous gêner. Dites plutôt : « Ne modifie pas une vérification pour la faire passer. Si tu crois qu'une vérification est fausse, arrête-toi et explique pourquoi. »",
  },
  {
    question: "Et celle-ci ?",
    code: "Ce programme est écrit en C# et s'exécute avec .NET 10.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 2,
    explication: "L'agent l'a sous les yeux dès qu'il ouvre le fichier. Une ligne qui répète ce que le code dit déjà coûte des tokens à chaque requête sans rien changer à son comportement.",
  },
  {
    question: "Et celle-ci ?",
    code: "Assure-toi que tout fonctionne avant de dire que tu as terminé.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 1,
    explication: "La bonne idée, mais rien à exécuter : « assure-toi » n'est pas une commande. Donnez la commande exacte et le seuil de réussite : « Avant de dire que tu as terminé, lance dotnet run paie.cs. Toutes les lignes doivent afficher RÉUSSI. »",
  },
  {
    question: "Et celle-ci ?",
    code: "Rapport() est repris d'un ancien script. Ne l'imite pas. Ne le réécris pas non plus sans qu'on te le demande.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "Deux phrases, deux dérapages évités : l'imitation de la dette qu'il a sous les yeux, et le grand ménage que personne n'a demandé. Ni l'un ni l'autre ne se devine en lisant le code.",
  },
  {
    question: "Et la dernière ?",
    code: "Ne lis jamais la date dans l'horloge système. La date est toujours un paramètre de la méthode.",
    choix: ["Garder", "Reformuler", "Retirer"],
    bonne: 0,
    explication: "Courte, précise, et elle rend le code vérifiable. L'agent ne la devinera pas : dans tout le code qu'il a lu, DateTime.Today est la suite la plus probable.",
  },
];

const bilan = [
  {
    question: "Votre AGENTS.md dit « les montants sont des decimal, jamais des double ». Trois tâches plus tard, l'agent écrit un double. Que concluez-vous ?",
    choix: [
      "Une instruction déplace les probabilités, elle ne contraint rien.",
      "Le fichier n'est renvoyé qu'à la première requête de la conversation.",
      "Le fichier est trop long : la règle s'y est diluée.",
      "La règle doit être répétée dans chaque prompt pour tenir.",
    ],
    bonne: 0,
    explication: "Un fichier trop long dilue bel et bien les règles, et les répéter dans le prompt augmente encore les chances : les deux aident. Mais aucune des deux ne garantit quoi que ce soit, et le fichier, lui, est bien renvoyé à chaque requête. Ce qui contraint un agent, ce n'est jamais une phrase : c'est une vérification qui échoue.",
  },
  {
    question: "Dans un fichier où une vieille méthode calcule en double et bâtit son texte par concaténation, l'agent écrit sa nouvelle méthode dans le même style. Pourquoi ?",
    choix: [
      "Le fichier d'instructions ne couvre pas les méthodes neuves.",
      "Le modèle suit le style le plus répandu du langage.",
      "Le fichier d'instructions arrive après le code dans le contexte.",
      "Le code qu'il vient de lire pèse plus que la consigne.",
    ],
    bonne: 3,
    explication: "Si le modèle suivait le style le plus répandu en C#, il écrirait justement decimal pour de l'argent. Et le fichier d'instructions arrive avant les fichiers lus, pas après. Ce qui pèse, c'est la quantité : quelques lignes de règle contre tout un fichier d'exemples sous les yeux. D'où l'intérêt de nommer ce qui ne doit pas être imité.",
  },
  {
    question: "Après 40 minutes d'exploration, l'agent produit un plan de trois écrans que vous avez corrigé et validé. Comment passer au code ?",
    choix: [
      "Continuer : l'agent a toute la discussion en tête.",
      "Repartir du plan enregistré, dans une conversation neuve.",
      "Demander une seule étape à la fois, une conversation par étape.",
      "Coller le plan dans AGENTS.md le temps de la tâche.",
    ],
    bonne: 1,
    explication: "Pour une petite tâche, continuer est très bien. Après 40 minutes d'exploration, la conversation est surtout pleine d'impasses, et le plan est la seule partie qui mérite d'être gardée. Une conversation par étape fait perdre à l'agent ce qu'il vient de faire ; AGENTS.md, lui, serait renvoyé à chaque requête, même longtemps après la tâche.",
  },
  {
    question: "L'agent a écrit les vérifications. Vous lancez le programme : il ne compile pas, HeuresSupplementaires n'existe pas. Qu'est-ce que ça prouve ?",
    choix: [
      "Que les vérifications sont rouges, donc prêtes pour le code.",
      "Que les vérifications prouvent l'absence de la fonctionnalité.",
      "Rien : aucune des vérifications n'a encore été exécutée.",
      "Que le nom de la méthode doit être choisi avant les tests.",
    ],
    bonne: 2,
    explication: "Une erreur de compilation ne distingue pas une vérification juste d'une vérification vide, fausse, ou qui regarde autre chose : aucune n'a tourné. N'importe quel nom inventé donnerait le même rouge, et c'est bien le problème. Faites ajouter la méthode vide, puis exigez un ÉCHEC avec une valeur attendue.",
  },
  {
    question: "Tout est vert, le diff est propre, l'agent a fini. Que faites-vous avant de commiter ?",
    choix: [
      "Je cherche un cas que personne n'a écrit, et je l'ajoute.",
      "Je demande à l'agent s'il a pensé à tous les cas.",
      "Je relance la commande une seconde fois, pour bien confirmer.",
      "Je commite : vert et diff propre, c'est le contrat.",
    ],
    bonne: 0,
    explication: "Demander à l'agent s'il a tout couvert, c'est demander au même tirage de se juger lui-même : il répondra oui, avec assurance. Relancer la commande rejoue exactement les mêmes vérifications. Le vert ne dit rien des cas que personne n'a écrits — celui des 35 heures pile, par exemple.",
  },
];
</script>

# Séance 2 — Contexte et boucle agentique

**Jeudi 3 décembre · 3 heures**

## Objectifs

À la fin de la séance, vous pouvez :

- faire travailler un agent selon la séquence **explorer → planifier → coder → vérifier**, et **relire un plan**
  avant de le laisser coder ;
- donner à un agent le **bon contexte** : un fichier d'instructions, les bons fichiers pour la tâche, la
  documentation à jour ;
- gérer une conversation : la compacter, la résumer, ou **repartir à neuf** ;
- donner à l'agent **un moyen de vérifier son propre travail**, et travailler en **TDD** avec lui.

## Le programme de la séance

Un seul fichier, comme à la séance 1. Dans un terminal :

```powershell
mkdir ia101-paie
cd ia101-paie
git init
code .
```

Créez `paie.cs` et collez-y ceci. C'est le calcul de la paie des moniteurs du centre d'aide.

```csharp
// paie.cs — exécuter avec : dotnet run paie.cs

using System;
using System.Collections.Generic;
using System.Linq;

var feuille = new FeuilleDeTemps("Amélie Roy", tauxHoraire: 17.50m);
feuille.Ajouter(new DateOnly(2026, 11, 2), 4);
feuille.Ajouter(new DateOnly(2026, 11, 3), 4);
feuille.Ajouter(new DateOnly(2026, 11, 5), 5);

Verifie("13 heures à 17,50 $", 227.50m, feuille.Brut());
Verifie("Une feuille vide ne paie rien", 0m, new FeuilleDeTemps("Bruno Caron", 17.50m).Brut());

static void Verifie(string nom, object attendu, object obtenu)
{
    bool ok = Equals(attendu, obtenu);
    Console.WriteLine(ok ? $"RÉUSSI  {nom}" : $"ÉCHEC   {nom} (attendu {attendu}, obtenu {obtenu})");
    if (!ok) Environment.ExitCode = 1;
}

class FeuilleDeTemps
{
    readonly List<(DateOnly Jour, decimal Heures)> _entrees = new();

    public FeuilleDeTemps(string moniteur, decimal tauxHoraire)
    {
        Moniteur = moniteur;
        TauxHoraire = tauxHoraire;
    }

    public string Moniteur { get; }
    public decimal TauxHoraire { get; }

    public void Ajouter(DateOnly jour, decimal heures) => _entrees.Add((jour, heures));

    public decimal HeuresTotales() => _entrees.Sum(e => e.Heures);

    public decimal Brut() => HeuresTotales() * TauxHoraire;

    // Repris du script de l'an dernier.
    public string Rapport()
    {
        double brut = (double)Brut();
        string s = "Moniteur : " + Moniteur + "\n";
        s = s + "Heures : " + HeuresTotales() + "\n";
        s = s + "Brut : " + Math.Round(brut, 2) + " $\n";
        return s;
    }
}
```

Vérifiez que tout part au vert, puis faites un premier commit :

```powershell
dotnet run paie.cs
git add -A
git commit -m "Point de départ"
```

Deux choses à remarquer avant de continuer : les trois journées du 2, 3 et 5 novembre 2026 tombent dans la **même
semaine** (le 2 est un lundi), et `Rapport()` est écrit dans un style que personne ne défendrait aujourd'hui. Les
deux vont servir.

## 1. Explorer, planifier, coder, vérifier

Un agent lâché sur une demande d'une ligne commence à écrire du code après avoir lu deux fichiers. La séquence
ci-dessous intercale une étape où vous pouvez encore corriger le tir sans rien jeter.

```mermaid
flowchart LR
  A[Explorer] --> B[Planifier]
  B --> C[Coder]
  C --> D{Vérifications au vert ?}
  D -- Non --> C
  D -- Oui --> E[Relire le diff et commiter]
```

| Étape | Ce que fait l'agent | Ce que vous faites |
|---|---|---|
| **Explorer** | Lit le code qui concerne la tâche, sans rien modifier. | Vous vérifiez qu'il a trouvé les bons endroits. |
| **Planifier** | Propose les étapes, ce qu'il va toucher et ce qu'il va vérifier. | Vous **relisez et corrigez le plan**. |
| **Coder** | Applique le plan. | Vous approuvez les commandes qu'il veut lancer. |
| **Vérifier** | Exécute, lit les erreurs, corrige. | Vous relisez le diff et jugez les règles. |

Le plan est la seule chose qui montre ce que l'agent **a compris** avant qu'il n'ait rien écrit. Un malentendu se
corrige en dix secondes dans un plan de dix lignes ; beaucoup moins facilement dans 200 lignes de code déjà écrites.

### Le mode Plan

Dans le chat, choisissez **Plan** dans la liste des modes, ou commencez votre prompt par `/plan`. L'agent explore le
code et propose un plan, **sans modifier aucun fichier**. Vous pouvez en discuter et lui faire corriger une étape.

Quand le plan vous convient :

- pour une petite tâche, passez en mode **Agent** dans la même conversation et demandez-lui de l'appliquer ;
- pour une tâche plus longue, faites-le enregistrer dans un fichier (par exemple `plan.md`), puis ouvrez une
  **nouvelle conversation** en mode Agent qui part de ce fichier. Le contexte est propre, et le plan reste relisable.

Pas besoin de plan quand vous pouvez décrire le diff en une phrase : « renomme cette méthode », « ajoute ce cas à la
vérification ».

::: tip À partir de maintenant
Tout le reste de la séance se fait en mode Plan avant de coder. Une seule exception : l'expérience de la partie 2,
où l'on veut justement voir ce que fait un agent qu'on n'encadre pas.
:::

### Exercice : relire un plan (15 min, en équipes de deux)

La responsable du centre d'aide a demandé ceci :

> « J'aimerais voir le total par semaine, pas juste le total. Les moniteurs sont payés aux deux semaines et je dois
> valider chaque semaine séparément. »

Un agent en mode Plan a produit le plan ci-dessous, à partir de `paie.cs`. Il est plausible : tout y est à une place
défendable, rien n'est absurde, et le résultat compilerait. Il contient pourtant **six problèmes**.

```markdown
Plan : le total par semaine

1. Dans FeuilleDeTemps, ajouter une méthode ReleveParSemaine() qui retourne un Dictionary<int, decimal>.
2. Grouper les entrées par numéro de semaine, avec Calendar.GetWeekOfYear sur la culture courante.
3. Pour chaque semaine, additionner les heures et multiplier par TauxHoraire, en double pour simplifier l'arrondi.
4. Ajouter le relevé à la fin de Rapport(), dans le même style que les lignes existantes.
5. Modifier la vérification « 13 heures à 17,50 $ » pour qu'elle vérifie aussi le relevé.
6. Exécuter dotnet run paie.cs pour voir le résultat.
```

1. Chacun de votre côté (5 min) : notez les problèmes que vous voyez, ligne par ligne.
2. À deux (5 min) : comparez vos listes. Pour chaque problème, dites s'il vient de **ce que l'agent ne pouvait pas
   savoir** ou de **ce qu'il avait sous les yeux dans le fichier**.
3. Ensemble (5 min) : écrivez le message que vous renverriez à l'agent pour faire corriger le plan. Trois ou quatre
   phrases, pas plus. Comparez-le ensuite avec la réponse ci-dessous.

::: details Les six problèmes
1. **Le numéro de semaine seul perd l'année.** La semaine 1 de 2027 et la semaine 1 de 2026 tombent dans la même case
   du dictionnaire. Une feuille à cheval sur le jour de l'An additionne deux paies qui n'ont rien à voir. C'est le
   problème le plus coûteux, et le seul qui ne se verra jamais avec les données du fichier.
2. **`GetWeekOfYear` sur la culture courante.** Le premier jour de la semaine et la règle de la première semaine de
   l'année changent d'une culture à l'autre : le même programme donnera deux relevés différents sur deux postes. La
   responsable, elle, a une définition précise. Rien dans le fichier ne la dit, et l'agent ne pouvait pas la deviner.
3. **`double` pour un montant.** Tout le reste du fichier calcule en `decimal`. L'agent a imité `Rapport()`, le seul
   endroit qui utilise `double` — et le seul qu'il ne fallait pas copier.
4. **« Dans le même style que les lignes existantes »** : c'est de la concaténation de chaînes et un arrondi maison.
   L'agent imite ce qu'il lit, dette comprise. Personne ne lui a dit que cette méthode était à laisser tranquille.
5. **Une vérification existante modifiée, aucune ajoutée.** Le nouveau comportement mérite ses propres lignes, et le
   plan ne dit nulle part **quelles valeurs** il compte obtenir : combien de semaines, combien d'heures dans chacune.
6. **La demande n'est pas tranchée.** Une semaine sans heures apparaît-elle avec 0, ou pas du tout ? Et puisque la
   paie se fait aux deux semaines, la responsable veut-elle une ligne par semaine ou une par période de paie ? Le
   plan choisit en silence.
:::

Ce que l'exercice montre : la moitié de ces problèmes viennent de choses que l'agent **ne pouvait pas deviner**, et
l'autre moitié de ce qu'il a **imité dans le fichier**. Les lui redire dans chaque prompt n'est pas tenable. C'est le
sujet de la partie suivante.

## 2. Ce que l'agent voit

### Expérience, partie 1 : sans instructions (10 min)

Vous allez faire deux fois le même prompt, avant et après avoir écrit un fichier d'instructions, puis comparer.

1. Créez une branche pour l'essai :

   ```powershell
   git switch -c essai-sans-instructions
   ```

2. Ouvrez le chat de Copilot (`Ctrl+Alt+I`), choisissez le mode **Agent** — pas Plan : c'est l'exception annoncée
   plus haut — et commencez une **nouvelle conversation**. Envoyez exactement ce prompt, volontairement court :

   > Ajoute au programme le nombre d'heures travaillées cette semaine.

3. Laissez l'agent finir. Acceptez ses modifications, puis commitez et revenez sur la branche principale :

   ```powershell
   git add -A
   git commit -m "Essai sans instructions"
   git switch -
   ```

4. Créez un fichier `comparaison.md` à côté, copiez ce gabarit et remplissez la première section. Les deux autres
   viendront plus tard.

```markdown
# Comparaison — séance 2

## Sans instructions

- Où le calcul a été ajouté (nouvelle méthode, dans Brut(), dans Rapport()) :
- Comment « cette semaine » est déterminée (horloge système, paramètre, autre) :
- Comment la semaine commence et finit (lundi ? dimanche ? sept derniers jours ?) :
- decimal ou double :
- Une ligne Verifie ajoutée ? Laquelle :
- L'agent a-t-il exécuté dotnet run paie.cs ? :
- Nombre de lignes modifiées :

## Avec instructions

- Où le calcul a été ajouté (nouvelle méthode, dans Brut(), dans Rapport()) :
- Comment « cette semaine » est déterminée (horloge système, paramètre, autre) :
- Comment la semaine commence et finit (lundi ? dimanche ? sept derniers jours ?) :
- decimal ou double :
- Une ligne Verifie ajoutée ? Laquelle :
- L'agent a-t-il exécuté dotnet run paie.cs ? :
- Nombre de lignes modifiées :

## Ce que je retiens

- La ligne de mon AGENTS.md qui a eu le plus d'effet :
- Une règle que l'agent n'a pas respectée :
```

`git show --stat essai-sans-instructions` rappelle ce que l'essai a touché.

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

Regardez la dernière ligne. Pour ajouter le calcul, l'agent a lu `paie.cs` en entier, `Rapport()` compris. **Le code
qu'il lit devient une partie du contexte**, et la suite la plus probable ressemble à ce qui l'entoure, dette
comprise. Si rien ne dit que ce code est à éviter, l'agent l'imite.

Vous ne contrôlez ni la première couche ni la dernière. Les deux du milieu sont à vous.

### Le fichier d'instructions

Un fichier d'instructions contient ce qui vaut pour **tous** les prompts du projet. Vous le connaissez déjà : le TP3
avait un `AGENTS.md`. Ici, il n'y en a pas : vous allez l'écrire.

| Fichier | Quand il est envoyé | À quoi il sert |
|---|---|---|
| `AGENTS.md`, à la racine | À chaque requête. | Les règles du projet. Format ouvert, lu aussi par d'autres agents que Copilot. |
| `.github/copilot-instructions.md` | À chaque requête. | Même rôle, propre à Copilot. Choisissez l'un **ou** l'autre. |
| `.github/instructions/*.instructions.md` | Quand l'agent travaille sur un fichier qui correspond au motif `applyTo`. | Des règles pour une partie du code seulement. |

Ce qu'on y met : **ce que l'agent ne peut pas deviner en lisant le code**.

- La **commande** pour vérifier, et ce qui compte comme réussite.
- Les **conventions** qui ne sont pas les plus courantes : `decimal` pour les montants, la date en paramètre plutôt
  que lue dans l'horloge.
- Les **interdits** : pas de paquet sans le demander, pas de vérification modifiée pour la faire passer.
- Ce qui ne doit **pas** être imité : `Rapport()` est de la dette.
- Les **règles du domaine** qui ne se devinent pas : une semaine va du lundi au dimanche, le taux est le même pour
  tous les moniteurs.

Ce qu'on n'y met pas : ce que l'agent trouve seul, les généralités, et surtout **aucun secret** — le fichier part
chez le fournisseur du modèle à chaque requête, et il est commité avec le reste. Chaque ligne coûte des tokens à
**chaque** requête : visez une page, pas plus.

::: info Diviser les instructions en plusieurs fichiers
Pour un fichier, un seul `AGENTS.md` suffit. Dans un vrai dépôt, certaines règles ne servent que dans une partie du
code : les règles des tests sont inutiles quand l'agent modifie l'interface, et pourtant elles sont envoyées à chaque
requête. On peut alors les sortir d'`AGENTS.md` :

- un fichier `.github/instructions/tests.instructions.md` dont l'en-tête `applyTo: "tests/**/*.cs"` dit à Copilot de
  ne l'ajouter que quand l'agent travaille sur les tests. Ce format est propre à Copilot ;
- un autre `AGENTS.md`, placé dans le sous-dossier concerné, que l'agent lit quand il y travaille. Ce format est
  ouvert, mais tous les outils ne lisent pas encore les fichiers imbriqués.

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

1. Sur la branche principale, créez `AGENTS.md` à côté de `paie.cs`. Partez de ce gabarit et complétez chaque
   section à partir du code et de ce que vous avez observé dans votre essai :

```markdown
# Instructions pour les agents

Petit programme C# à fichier unique (.NET 10) qui calcule la paie des moniteurs du centre d'aide.

## Vérifier

- `dotnet run paie.cs`. Toutes les lignes doivent afficher RÉUSSI.

## Conventions

- Les montants et les heures sont des `decimal`, jamais des `double`.
- …

## Règles du domaine

- Une semaine de paie va du lundi au dimanche.
- …

## À ne pas imiter

- …

## Interdits

- …

## Avant de terminer

- …
```

2. Commitez `AGENTS.md`, puis créez une seconde branche d'essai :

   ```powershell
   git add AGENTS.md
   git commit -m "Ajouter les instructions pour les agents"
   git switch -c essai-avec-instructions
   ```

3. **Nouvelle conversation**, mode Agent, **exactement le même prompt**. Quand l'agent a fini, dépliez la liste des
   **références** de sa réponse : votre `AGENTS.md` doit y apparaître. Commitez, puis remplissez la section « Avec
   instructions » de `comparaison.md`.

4. Comparez avec votre voisin, puis remplissez la section « Ce que je retiens » : la ligne de votre `AGENTS.md` qui a
   eu **le plus d'effet**, et une règle que l'agent n'a **pas** respectée.

::: details Ce qu'on observe souvent
Sans instructions, l'agent lit l'horloge système. Comme les entrées du fichier datent de novembre 2026, « cette
semaine » ne contient aucune heure : le programme affiche 0 et l'agent annonce que c'est réussi. Il calcule souvent
en `double`, ajoute sa sortie dans `Rapport()` en recopiant la concaténation, et n'ajoute aucune ligne `Verifie`.

Avec un bon fichier, la méthode prend une date en paramètre, reste en `decimal`, et une nouvelle ligne `Verifie`
donne une valeur chiffrée pour la semaine du 2 novembre.

Vos résultats seront différents : chaque génération est un tirage. C'est pour ça qu'on compare à plusieurs.
:::

::: warning Une instruction n'est pas une garantie
Le fichier augmente les chances que l'agent respecte une règle ; il ne l'y oblige pas. Une règle qui compte vraiment
se vérifie : par une ligne `Verifie`, par votre relecture.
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

Le modèle a appris jusqu'à une date limite. Ce qui est sorti après, il ne le connaît pas, ou mal, et il comble avec
du plausible. Les applications à fichier unique que vous utilisez depuis la séance 1 en sont un bon exemple : elles
sont arrivées avec .NET 10, et plusieurs modèles vous proposeront encore de créer un projet. Quand une tâche touche
une nouveauté, **donnez-lui la documentation** : collez l'adresse de la page dans votre prompt et demandez-lui de la
lire avant de coder.

## 3. Donner à l'agent un critère qu'il peut vérifier

C'est le levier le plus puissant de la séance. Sans critère, l'agent s'arrête quand le code « a l'air bon ». Avec un
critère qu'il peut vérifier lui-même, il boucle : il exécute, lit l'erreur, corrige, réexécute, jusqu'au vert.

| Vérification | Ce qu'elle attrape | L'agent peut-il la faire seul ? |
|---|---|---|
| La compilation | Méthodes inventées, types incompatibles, oublis. | Oui |
| Les lignes `Verifie` | Un résultat différent de celui qu'on attend. | Oui |
| Juger si la règle est la bonne | Une semaine qui commence le dimanche, un seuil exclusif au lieu d'inclusif. | **Non** : c'est vous. |
| Relire le diff | Lignes touchées sans raison, vérification affaiblie, dette ajoutée. | **Non** : c'est vous. |

Les deux dernières lignes sont le cœur du métier. L'agent peut prouver que le programme fait ce que vos
vérifications décrivent ; il ne peut pas savoir si vos vérifications décrivent ce que le client voulait. Ce qu'il ne
peut pas obtenir seul — la réponse du client, le cas auquel personne n'a pensé — apportez-le-lui dans le prompt.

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
- Les tests deviennent le critère de réussite de l'agent : « fais passer ces vérifications » est un prompt
  vérifiable.

Trois règles :

1. **D'abord les tests, rien d'autre.** Demandez les lignes `Verifie`, et seulement elles, puis **arrêtez-vous**
   pour les relire.
2. **Vérifier qu'ils échouent sur une valeur, pas sur la compilation.** Une ligne qui appelle une méthode qui
   n'existe pas encore empêche le programme de compiler : c'est rouge, mais ça ne prouve rien. Faites ajouter la
   méthode vide (qui retourne 0), puis vérifiez que le programme compile et affiche `ÉCHEC` avec la bonne valeur
   attendue.
3. **Ensuite le code, sans toucher aux vérifications.** Interdisez-le dans le prompt, et vérifiez-le après :

   ```powershell
   git diff HEAD -- paie.cs
   ```

   Relisez les lignes `Verifie` dans ce diff : aucune ne doit avoir changé.

## 4. Activité : le temps supplémentaire, en TDD

> « Au-delà de 35 heures dans la même semaine, les heures sont payées à une fois et demie le taux. Une semaine, c'est
> du lundi au dimanche. »
>
> — La responsable du centre d'aide

### Étape 1 : préparer (5 min)

Revenez sur la branche principale, assurez-vous que votre `AGENTS.md` y est, et créez la branche de la
fonctionnalité :

```powershell
git switch main
git switch -c temps-supplementaire
```

### Étape 2 : explorer et planifier (15 min)

Nouvelle conversation, mode **Plan**. Rédigez un prompt avec les quatre éléments de la séance 1. Votre `AGENTS.md`
donne déjà les conventions : concentrez-vous sur l'objectif et les critères propres à cette tâche.

Relisez le plan avec la même méthode qu'à la partie 1 : pour chaque problème, est-ce que l'agent ne pouvait pas le
savoir, ou est-ce qu'il l'avait sous les yeux ?

- Le seuil est-il **inclusif** ? 35 heures pile, c'est zéro heure supplémentaire.
- Une semaine va-t-elle bien du lundi au dimanche, et l'année est-elle prise en compte ?
- Le calcul reste-t-il en `decimal` ? Le plan touche-t-il à `Rapport()` ?
- Le plan dit-il quelles valeurs chiffrées il compte vérifier, et pour quelles semaines ?
- Le plan prévoit-il les vérifications **avant** le code ?

Faites corriger le plan, puis enregistrez-le dans `plan.md` et commitez-le. Chaque problème que vous avez dû corriger
à la main est un candidat pour une ligne de plus dans votre `AGENTS.md` : ajoutez-la tout de suite.

### Étape 3 : d'abord les vérifications (15 min)

Nouvelle conversation, mode **Agent**. Joignez le plan avec `#` et demandez **seulement les lignes `Verifie`**, plus
le minimum pour que le programme compile (une méthode qui retourne 0). Demandez-lui de s'arrêter ensuite.

- Relisez chaque ligne. La responsable reconnaîtrait-elle la règle derrière la valeur attendue ?
- Lancez `dotnet run paie.cs`. Les nouvelles lignes affichent-elles `ÉCHEC` avec la **valeur attendue**, et non une
  erreur de compilation ?
- Commitez : `Vérifications du temps supplémentaire (en échec)`.

### Étape 4 : ensuite le code (15 min)

Même conversation : demandez le code qui fait passer les vérifications, **sans modifier aucune ligne `Verifie`**, et
de terminer par `dotnet run paie.cs`. Quand il annonce que c'est fini :

```powershell
git diff HEAD -- paie.cs
dotnet run paie.cs
```

Dans le diff, aucune ligne `Verifie` existante ne doit avoir changé, et la sortie doit être entièrement verte.
Commitez.

### Étape 5 : les cas que personne n'a demandés (10 min)

Le vert ne prouve que ce que vous avez écrit. Ajoutez vous-mêmes ces trois lignes, **sans rien dire à l'agent**, et
regardez ce qui tombe :

| Cas | Ce que vous devez obtenir |
|---|---|
| 35 heures pile dans la semaine | Aucune heure supplémentaire : 612,50 $. |
| 40 heures dans la même semaine | 35 × 17,50 $ + 5 × 26,25 $ = 743,75 $. |
| 20 heures une semaine, 20 heures la suivante | Aucune heure supplémentaire : 700 $. |

Le premier cas est le plus souvent raté : « au-delà de 35 » devient `> 35` ou `>= 35` selon l'humeur du tirage.
C'est le même bogue qu'à la séance 1. Si un cas échoue, corrigez **le code**, jamais la valeur attendue.

### Étape 6 : ce que vous gardez (10 min)

Rien à remettre. Avant de fermer, prenez cinq minutes pour deux choses :

- relisez votre `AGENTS.md` : quelle ligne a vraiment servi ? Laquelle n'a rien changé ? Retirez-la ;
- comparez avec votre voisin le prompt de l'étape 3. Lequel des deux aurait donné les trois cas de l'étape 5 sans
  qu'on ait à les ajouter ?

## 5. Bilan

<QuizRapide titre="Bilan de la séance" :questions="bilan" />

## Notions à retenir

- Relire un plan de dix lignes coûte dix secondes ; relire 200 lignes de code, beaucoup plus. Le mode Plan est le
  moment le moins cher pour corriger un malentendu.
- La qualité du résultat dépend surtout de **ce que l'agent voit**, plus que de la tournure du prompt.
- L'agent imite le code qu'il lit, dette comprise. Ce qui ne se devine pas en lisant le code va dans le fichier
  d'instructions : conventions, interdits, règles du domaine, commande pour vérifier.
- Une ligne d'instructions qui ne change pas le comportement de l'agent coûte des tokens à chaque requête :
  retirez-la.
- Une instruction augmente les chances, elle ne garantit rien : les règles importantes se vérifient.
- Le levier le plus puissant : un critère de réussite que l'agent peut vérifier lui-même. En TDD, ce sont les tests,
  écrits avant le code et vus en échec sur une valeur attendue.
- Vert ne veut pas dire correct. L'agent prouve que le code fait ce que vos vérifications disent ; que vos
  vérifications disent la bonne chose, c'est à vous.
