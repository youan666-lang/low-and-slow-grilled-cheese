// One line, one sandwich. Bread, two cheeses, butter on the crust, low
// heat with timing, and the lid-plus-rest trick, inside 200 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe =
  'Butter two thick sourdough slices on the outside, layer sharp cheddar, Gruyère and a swipe of Dijon inside, griddle on low 4 minutes a side under a lid, then rest 1 minute so the pull sets.';

if (recipe.trim() !== recipe) throw new Error('no stray whitespace around the recipe');
if (recipe.includes('\n')) throw new Error('one line means one line');
if (recipe.length > 200) throw new Error(`recipe runs ${recipe.length} characters; the gate allows 200`);
for (const needed of ['sourdough', 'cheddar', 'Butter', 'low 4 minutes', 'lid', 'rest 1 minute']) {
  if (!recipe.includes(needed)) throw new Error(`the sandwich is missing its ${needed}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe + '\n', 'utf8');
console.log(`${recipe.length}/200 characters`);
console.log(recipe);
