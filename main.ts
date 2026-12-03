// The Fridge Raid Breakfast Recipe Contest — Node 22, standard library only.
//
// The program writes one breakfast recipe to /output/entry.txt: The Golden
// Fridge-Raid Melt — two eggs scrambled with frozen mixed veg, piled on
// toast with melting cheddar and a spoon of Greek yogurt on the side.
// No trailing newline: the gate counts characters 1-1000 and the file
// holds exactly the recipe text.
//
// When run outside the grader's container, set MAKEFUN_OUTPUT_DIR to
// stand in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is fully deterministic: no network access, no randomness,
// and nothing read from the clock or the environment besides the
// optional output-directory override above.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The gate's limits for this competition.
const GATE = { minChars: 1, maxChars: 1000 } as const;

// The entry, as lines. Keep these lines byte-for-byte identical.
const ENTRY_LINES = [
  'THE GOLDEN FRIDGE-RAID MELT',
  'Serves 1. About 25g protein.',
  'You need: 2 eggs, 1 thick slice of bread, a small handful of frozen mixed veg (about 80g), 30g grated cheddar, 1 tablespoon of Greek yogurt, butter, salt, pepper, a pinch of chilli flakes.',
  '1. Melt a knob of butter in a pan on medium heat. Tip in the frozen veg and fry 2 minutes until the water is gone and the edges start to brown.',
  '2. Push the veg to one side. Crack both eggs into the empty side and scramble gently until just set, then fold the veg through.',
  '3. Toast the bread. Pile the eggy veg on top, scatter the cheddar over it so it melts into the hot egg, and spoon the yogurt on the side.',
  '4. Season well, add chilli flakes if you like heat, and eat it standing up in the kitchen — the runny yolk soaks into the toast and the cold yogurt cuts the richness.',
  '10 minutes, one pan, one plate.',
] as const;

// Assemble the entry text from its lines, with no trailing newline.
// Lines are joined with a single newline; the joiner is a named helper
// so the assembly step is explicit and testable on its own.
const LINE_SEP = '\n';

function joinLines(lines: readonly string[]): string {
  return lines.join(LINE_SEP);
}

function buildEntry(): string {
  return joinLines(ENTRY_LINES);
}

// The sealed scorer accepts 1-1000 characters and rejects a
// whitespace-only entry, so check the text before writing anything.
// Count Unicode code points, not UTF-16 units. Returns the count.
function validateEntry(text: string): number {
  const count = [...text].length;
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  if (count < GATE.minChars || count > GATE.maxChars) {
    throw new Error(
      `entry must be ${GATE.minChars}-${GATE.maxChars} characters, got ${count}`,
    );
  }
  return count;
}

// Resolve the output directory, defaulting to the grader's /output.
function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override !== undefined && override !== '' ? override : '/output';
}

function main(): void {
  const text = buildEntry();
  const charCount = validateEntry(text);
  const entryPath = join(resolveOutputDir(), 'entry.txt');
  mkdirSync(resolveOutputDir(), { recursive: true });
  writeFileSync(entryPath, text, 'utf8');
  console.log(`wrote ${entryPath} (${charCount} characters)`);
}

main();
