/**
 * What the landing says about the dictionary: totals per family and the name, duration and ease
 * of the effects on its wall. Same source as effects.data.ts, without shipping the 388-row index.
 */
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { defineLoader } from "vitepress";
import type { EffectFull } from "../theme/lib/taxonomy";

/** the wall, in order; each id has its drawing in EffectsWall.vue and its request in landing/i18n.ts */
const WALL = [
  "slam",
  "typewriter",
  "highlight",
  "stagger",
  "glitch",
  "squash-stretch",
  "draw-on",
  "morph",
  "bar-grow",
  "iris",
  "whip-pan",
  "blur-in",
];

export interface EffectsSummary {
  total: number;
  curated: number;
  families: { id: string; count: number }[];
  wall: { id: string; nome: string; dur: number | null }[];
}

declare const data: EffectsSummary;
export { data };

export default defineLoader({
  watch: ["../../../.agents/skills/motion-cena/references/motion-dictionary/*.json"],
  load(files: string[]): EffectsSummary {
    const all = files
      .filter((f) => basename(f) !== "schema.json")
      .flatMap((f) => JSON.parse(readFileSync(f, "utf-8")) as EffectFull[]);
    const count = new Map<string, number>();
    for (const e of all) count.set(e.familia, (count.get(e.familia) ?? 0) + 1);
    return {
      total: all.length,
      curated: all.filter((e) => e.origem === "dicionario-atual").length,
      families: [...count].map(([id, n]) => ({ id, count: n })).sort((a, b) => b.count - a.count),
      wall: WALL.map((id) => {
        const e = all.find((x) => x.id === id);
        if (!e) throw new Error(`effects-summary.data.ts: "${id}" is on the landing wall but not in the dictionary`);
        return { id, nome: e.nome, dur: e.padrao.duracao_s };
      }),
    };
  },
});
