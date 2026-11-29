<script setup lang="ts">
import { ref, onMounted } from "vue";

type Encodeur = { encode: (t: string) => number[]; decode: (t: number[]) => string };

const textes = [
  "La coordonnatrice des stages jumelle les étudiants avec les offres des entreprises.",
  "The internship coordinator matches students with company offers.",
  "anticonstitutionnellement",
  'public string NomComplet => $"{Prenom} {Nom}";',
];

const encodeur = ref<Encodeur | null>(null);
const estimations = ref<(number | null)[]>(textes.map(() => null));
const reveles = ref<boolean[]>(textes.map(() => false));

onMounted(async () => {
  encodeur.value = await import("gpt-tokenizer/encoding/o200k_base");
});

const decoupe = (t: string) => {
  const e = encodeur.value!;
  return e.encode(t).map((id) => e.decode([id]));
};

function ecart(i: number) {
  const reel = encodeur.value!.encode(textes[i]).length;
  const d = (estimations.value[i] ?? 0) - reel;
  if (d === 0) return "Pile !";
  return d > 0 ? `vous étiez ${d} trop haut` : `vous étiez ${-d} trop bas`;
}
</script>

<template>
  <div class="demo">
    <div class="titre">Devinez le nombre de tokens</div>
    <p class="consigne">Écrivez votre estimation pour chaque texte, puis révélez la réponse.</p>
    <div v-for="(t, i) in textes" :key="i" class="ligne">
      <code class="texte">{{ t }}</code>
      <div class="actions">
        <input
          type="number"
          min="1"
          placeholder="?"
          v-model.number="estimations[i]"
          :disabled="reveles[i]"
          :aria-label="'Estimation pour le texte ' + (i + 1)"
        />
        <button
          v-if="!reveles[i]"
          :disabled="!encodeur || !estimations[i]"
          @click="reveles[i] = true"
        >Révéler</button>
        <span v-else class="resultat">
          <strong>{{ encodeur!.encode(t).length }}</strong> tokens · {{ ecart(i) }}
        </span>
      </div>
      <div v-if="reveles[i]" class="jetons">
        <span v-for="(m, j) in decoupe(t)" :key="j" class="jeton" :class="'c' + (j % 6)">{{ m.replace(/ /g, "␣") }}</span>
      </div>
    </div>
    <button class="recommencer" @click="estimations = textes.map(() => null); reveles = textes.map(() => false)">
      Recommencer
    </button>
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
.consigne {
  font-size: 14px;
  margin: 4px 0 8px;
}
.ligne {
  padding: 10px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.texte {
  display: block;
  font-size: 14px;
  white-space: pre-wrap;
  word-break: break-word;
}
.actions {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 8px;
  flex-wrap: wrap;
}
input {
  width: 80px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
}
.actions button {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  border-radius: 8px;
  padding: 4px 14px;
  font-weight: 600;
}
.actions button:disabled {
  opacity: 0.4;
}
.resultat {
  font-size: 14px;
}
.resultat strong {
  font-size: 20px;
  color: var(--vp-c-brand-1);
}
.jetons {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  margin-top: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
}
.jeton {
  padding: 1px 4px;
  border-radius: 4px;
  white-space: pre;
}
.c0 { background: #bfdbfe; color: #1e3a8a; }
.c1 { background: #bbf7d0; color: #14532d; }
.c2 { background: #fde68a; color: #713f12; }
.c3 { background: #fbcfe8; color: #831843; }
.c4 { background: #ddd6fe; color: #4c1d95; }
.c5 { background: #fed7aa; color: #7c2d12; }
.recommencer {
  margin-top: 8px;
  font-size: 13px;
  text-decoration: underline;
  color: var(--vp-c-text-2);
}
</style>
