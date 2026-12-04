import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));

const recipe = `FRIDGE-RAID POWER OMELETTE (10 min, 32g protein)
Ingredients: 3 eggs, 1/2 cup cottage cheese, 1 slice bread, a handful of frozen spinach, 1 tomato, salt, chili flakes.
1. Beat the eggs with the cottage cheese and a pinch of salt.
2. Toast the bread.
3. Wilt the spinach in a hot oiled pan, 1 minute.
4. Pour in the eggs, swirl, add diced tomato, cook 2 minutes until just set.
5. Fold, slide onto the toast, shower with chili flakes.
Protein: about 32g per serving. Cost: under $2. One pan, one plate, zero washing-up drama.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(rootDir, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== recipe) {
  throw new Error("Read-back validation failed: entry.txt differs from the recipe text");
}
if (readBack.length < 1 || readBack.length > 1000) {
  throw new Error(`Read-back validation failed: entry.txt is ${readBack.length} characters, outside the 1-1000 gate`);
}
console.log(`Wrote ${recipe.length} characters to ${outPath}`);
console.log("Read-back validation passed: entry.txt is byte-identical to the recipe text");
