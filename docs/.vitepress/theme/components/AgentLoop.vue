<script setup lang="ts">
import { ref, computed, watch, nextTick } from "vue";

type Acteur = "vous" | "modele" | "outil";
type Etape = { acteur: Acteur; texte: string; detail?: string; alerte?: boolean };

const etapes: Etape[] = [
  {
    acteur: "vous",
    texte: "« Dans l'écran Jumelage, affiche « Complet » au lieu de « 0 place(s) restante(s) ». Les tests doivent passer. »",
  },
  { acteur: "modele", texte: "Je dois d'abord trouver où ce texte est affiché." },
  {
    acteur: "outil",
    texte: "Rechercher « place(s) » dans la solution",
    detail: "1 résultat : View/JumelageView.xaml, ligne 47",
  },
  { acteur: "modele", texte: "Je lis la vue et la classe Offre pour comprendre d'où vient le nombre." },
  {
    acteur: "outil",
    texte: "Lire JumelageView.xaml et Model/Offre.cs",
    detail: "Offre expose PlacesRestantes et EstComblee",
  },
  { acteur: "modele", texte: "J'ajoute une propriété TextePlaces à Offre et je modifie la liaison dans la vue." },
  { acteur: "outil", texte: "Modifier Offre.cs et JumelageView.xaml", detail: "2 fichiers modifiés" },
  { acteur: "outil", texte: "Exécuter dotnet build", detail: "Génération réussie" },
  { acteur: "outil", texte: "Exécuter dotnet test", detail: "Aucun test ne couvre TextePlaces" },
  { acteur: "modele", texte: "J'ajoute deux tests : offre avec des places, offre comblée." },
  { acteur: "outil", texte: "Créer un test dans OffreTests.cs, puis exécuter dotnet test", detail: "Tous les tests passent" },
  { acteur: "modele", texte: "« C'est fait : la vue affiche « Complet » quand l'offre est comblée. »" },
  {
    acteur: "vous",
    texte: "Relire le diff, lancer l'application et regarder l'écran avant d'accepter.",
    alerte: true,
  },
];

const index = ref(0);
const liste = ref<HTMLOListElement | null>(null);
// Garde l'étape courante visible dans la trace, sans faire défiler la page.
watch(index, async () => {
  await nextTick();
  if (liste.value) liste.value.scrollTop = liste.value.scrollHeight;
});
const etape = computed(() => etapes[index.value]);
const visibles = computed(() => etapes.slice(0, index.value + 1));

const noms: Record<Acteur, string> = { vous: "Vous", modele: "Modèle", outil: "Outils" };

// Schéma : Vous en haut à gauche, Modèle en bas à gauche, Outils en bas à droite.
const noeuds: { id: Acteur; x: number; y: number }[] = [
  { id: "vous", x: 60, y: 40 },
  { id: "modele", x: 60, y: 160 },
  { id: "outil", x: 200, y: 160 },
];

// Deux flèches parallèles entre chaque paire de nœuds, arrêtées au bord des cercles.
const fleches = [
  { id: "vous-modele", x1: 50, y1: 70, x2: 50, y2: 130, texte: "demande", tx: 42, ty: 104, ancre: "end" },
  { id: "modele-vous", x1: 70, y1: 130, x2: 70, y2: 70, texte: "réponse", tx: 78, ty: 104, ancre: "start" },
  { id: "modele-outil", x1: 90, y1: 150, x2: 169, y2: 150, texte: "appel", tx: 130, ty: 142, ancre: "middle" },
  { id: "outil-modele", x1: 170, y1: 170, x2: 91, y2: 170, texte: "résultat", tx: 130, ty: 186, ancre: "middle" },
];

const flecheActive = computed(() => {
  const avant = etapes[index.value - 1]?.acteur;
  const maintenant = etape.value.acteur;
  if (!avant) return "";
  if (avant === maintenant && maintenant === "outil") return "modele-outil";
  return `${avant}-${maintenant}`;
});

const tours = computed(
  () => visibles.value.filter((e, i) => e.acteur === "outil" && visibles.value[i - 1]?.acteur === "modele").length
);
</script>

<template>
  <div class="demo">
    <div class="titre">La boucle d'un agent, pas à pas</div>
    <div class="corps">
      <svg viewBox="-15 0 265 215" class="schema" role="img" aria-label="Schéma de la boucle agentique">
        <defs>
          <marker
            v-for="m in ['gris', 'actif']"
            :id="'fleche-' + m"
            :key="m"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="9"
            markerHeight="9"
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path d="M0,1 L10,5 L0,9 z" :class="'pointe-' + m" />
          </marker>
        </defs>
        <g v-for="f in fleches" :key="f.id">
          <line
            :x1="f.x1"
            :y1="f.y1"
            :x2="f.x2"
            :y2="f.y2"
            :class="['lien', { actif: flecheActive === f.id }]"
            :marker-end="`url(#fleche-${flecheActive === f.id ? 'actif' : 'gris'})`"
          />
          <text :x="f.tx" :y="f.ty" :text-anchor="f.ancre" :class="['legende', { actif: flecheActive === f.id }]">
            {{ f.texte }}
          </text>
        </g>
        <g v-for="n in noeuds" :key="n.id">
          <circle :cx="n.x" :cy="n.y" r="30" :class="['noeud', n.id, { actif: etape.acteur === n.id }]" />
          <text :x="n.x" :y="n.y + 5" text-anchor="middle" class="etiquette">{{ noms[n.id] }}</text>
        </g>
        <text x="130" y="210" text-anchor="middle" class="tours">tours de boucle : {{ tours }}</text>
      </svg>

      <ol ref="liste" class="trace">
        <li
          v-for="(e, i) in visibles"
          :key="i"
          :class="[e.acteur, { courant: i === index, alerte: e.alerte }]"
        >
          <span class="qui">{{ noms[e.acteur] }}</span>
          <span>{{ e.texte }}</span>
          <span v-if="e.detail" class="detail">→ {{ e.detail }}</span>
        </li>
      </ol>
    </div>
    <div class="controles">
      <button :disabled="index === 0" @click="index--">◀ Précédent</button>
      <span>{{ index + 1 }} / {{ etapes.length }}</span>
      <button class="principal" :disabled="index === etapes.length - 1" @click="index++">Suivant ▶</button>
      <button @click="index = 0">Recommencer</button>
    </div>
    <p class="note">
      Dans un chat, c'est vous qui faites la boucle : copier, coller, compiler, recoller l'erreur. Un agent la fait seul,
      avec ses outils. Il vous reste la dernière étape.
    </p>
  </div>
</template>

<style scoped>
.demo {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  margin: 20px 0;
  background: var(--vp-c-bg-soft);
}
.titre {
  font-weight: 700;
}
.corps {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 16px;
  margin-top: 10px;
  align-items: start;
}
@media (max-width: 640px) {
  .corps {
    grid-template-columns: 1fr;
  }
  .schema {
    max-width: 240px;
    margin: 0 auto;
  }
}
.schema {
  width: 100%;
  color: var(--vp-c-text-2);
}
.lien {
  stroke: var(--vp-c-text-2);
  stroke-width: 2;
  transition: stroke 0.25s;
}
.lien.actif {
  stroke: var(--vp-c-brand-1);
  stroke-width: 3;
}
.pointe-gris {
  fill: var(--vp-c-text-2);
}
.pointe-actif {
  fill: var(--vp-c-brand-1);
}
.legende {
  font-size: 11px;
  fill: var(--vp-c-text-2);
}
.legende.actif {
  fill: var(--vp-c-brand-1);
  font-weight: 700;
}
.noeud {
  fill: var(--vp-c-bg);
  stroke: var(--vp-c-divider);
  stroke-width: 3;
  transition: all 0.25s;
}
.noeud.actif.vous {
  fill: #dbeafe;
  stroke: #2563eb;
}
.noeud.actif.modele {
  fill: #ede9fe;
  stroke: #7c3aed;
}
.noeud.actif.outil {
  fill: #dcfce7;
  stroke: #16a34a;
}
.etiquette {
  font-size: 13px;
  font-weight: 600;
  fill: var(--vp-c-text-1);
}
.noeud.actif + .etiquette {
  fill: #111827;
}
.tours {
  font-size: 12px;
  fill: var(--vp-c-text-2);
}
.trace {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 340px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
}
.trace li {
  margin: 0;
  padding: 6px 10px;
  border-left: 4px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  opacity: 0.65;
  display: flex;
  flex-direction: column;
}
.trace li.courant {
  opacity: 1;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.12);
}
.trace li.vous {
  border-left-color: #2563eb;
}
.trace li.modele {
  border-left-color: #7c3aed;
}
.trace li.outil {
  border-left-color: #16a34a;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}
.trace li.alerte {
  border-left-color: #dc2626;
  font-weight: 600;
}
.qui {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-base);
}
.detail {
  color: var(--vp-c-text-2);
}
.controles {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 12px;
  font-size: 14px;
  flex-wrap: wrap;
}
.controles button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 12px;
}
.controles button:disabled {
  opacity: 0.4;
}
.principal {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  border-color: var(--vp-c-brand-1) !important;
  font-weight: 600;
}
.note {
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin: 10px 0 0;
}
</style>
