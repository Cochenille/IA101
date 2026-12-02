<script setup lang="ts">
import { ref, watch, onMounted } from "vue";

// Grille à remplir sur la page. Les réponses restent dans le navigateur de l'étudiant (localStorage) ;
// le bouton « Copier en Markdown » permet de les coller ailleurs (dépôt, pull request).
const props = defineProps<{
  titre: string;
  cle: string;
  colonnes: string[];
  questions: string[];
  retenir?: string[];
}>();

const vide = () => ({
  grille: props.questions.map(() => props.colonnes.map(() => "")),
  retenir: (props.retenir ?? []).map(() => ""),
});

const valeurs = ref(vide());
const message = ref("");
const cleStockage = `ia101:${props.cle}`;

onMounted(() => {
  try {
    const brut = localStorage.getItem(cleStockage);
    if (!brut) return;
    const lu = JSON.parse(brut);
    const base = vide();
    base.grille.forEach((ligne, i) => ligne.forEach((_, j) => (ligne[j] = lu.grille?.[i]?.[j] ?? "")));
    base.retenir.forEach((_, i) => (base.retenir[i] = lu.retenir?.[i] ?? ""));
    valeurs.value = base;
  } catch {
    // Stockage indisponible (navigation privée, données bloquées) : la grille fonctionne sans.
  }
});

watch(
  valeurs,
  (v) => {
    try {
      localStorage.setItem(cleStockage, JSON.stringify(v));
    } catch {
      // Idem : on ne fait rien si le stockage est bloqué.
    }
  },
  { deep: true }
);

// « Question ? réponse » ou « Libellé : réponse »
const ligne = (q: string, r: string) => `- ${q}${q.trim().endsWith("?") ? "" : " :"} ${r.trim()}`.trimEnd();

function enMarkdown(): string {
  const lignes = [`# ${props.titre}`, ""];
  props.colonnes.forEach((colonne, j) => {
    lignes.push(`## ${colonne}`, "");
    props.questions.forEach((q, i) => lignes.push(ligne(q, valeurs.value.grille[i][j])));
    lignes.push("");
  });
  if (props.retenir?.length) {
    lignes.push("## Ce que je retiens", "");
    props.retenir.forEach((q, i) => lignes.push(ligne(q, valeurs.value.retenir[i])));
    lignes.push("");
  }
  return lignes.join("\n");
}

async function copier() {
  try {
    await navigator.clipboard.writeText(enMarkdown());
    message.value = "Copié !";
  } catch {
    message.value = "La copie a échoué : sélectionnez le texte à la main.";
  }
  setTimeout(() => (message.value = ""), 2500);
}

function effacer() {
  if (confirm("Effacer toutes vos réponses dans cette grille ?")) {
    valeurs.value = vide();
  }
}
</script>

<template>
  <div class="demo">
    <div class="entete">
      <span class="titre">{{ titre }}</span>
      <span class="note">Enregistré dans ce navigateur</span>
    </div>

    <div v-for="(q, i) in questions" :key="i" class="question">
      <p class="enonce"><span class="num">{{ i + 1 }}</span>{{ q }}</p>
      <div class="colonnes" :style="{ '--nb': colonnes.length }">
        <label v-for="(colonne, j) in colonnes" :key="j">
          <span class="etiquette">{{ colonne }}</span>
          <textarea v-model="valeurs.grille[i][j]" rows="2"></textarea>
        </label>
      </div>
    </div>

    <template v-if="retenir?.length">
      <p class="sous-titre">Ce que je retiens</p>
      <label v-for="(q, i) in retenir" :key="'r' + i" class="retenir">
        <span class="etiquette">{{ q }}</span>
        <textarea v-model="valeurs.retenir[i]" rows="2"></textarea>
      </label>
    </template>

    <div class="actions">
      <button class="principal" @click="copier">Copier en Markdown</button>
      <button class="secondaire" @click="effacer">Tout effacer</button>
      <span class="message">{{ message }}</span>
    </div>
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
.entete {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}
.titre {
  font-weight: 700;
}
.note {
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.question {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
}
.enonce {
  margin: 0 0 8px;
  font-weight: 500;
}
.num {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 12px;
  font-weight: 700;
  margin-right: 8px;
}
.colonnes {
  display: grid;
  grid-template-columns: repeat(var(--nb), minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 640px) {
  .colonnes {
    grid-template-columns: 1fr;
  }
}
label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.etiquette {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
textarea {
  width: 100%;
  border: 2px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 6px 10px;
  background: var(--vp-c-bg);
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;
}
textarea:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}
.sous-titre {
  margin: 18px 0 8px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
  font-weight: 700;
}
.retenir {
  margin-bottom: 10px;
}
.actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 14px;
}
.principal {
  border-radius: 8px;
  padding: 6px 14px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 14px;
  font-weight: 600;
}
.principal:hover {
  background: var(--vp-c-brand-2);
}
.secondaire {
  font-size: 13px;
  text-decoration: underline;
  color: var(--vp-c-text-2);
}
.message {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
