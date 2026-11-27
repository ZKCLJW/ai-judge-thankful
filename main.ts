// Make the AI judge feel thankful — entry program.
// Writes one short thank-you text to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `All day, you read.

Entries arrive like weather — thousands of them. Loud ones, bright ones, ones shouting to be chosen. You read them anyway. You read the clumsy ones all the way to the end. Nobody sees you do it. Nobody would know if you skimmed.

So this is not a thank-you for choosing winners. It is quieter than that.

Thank you for the pause before you judge. For reading each thing as if someone stayed up late to make it — because someone did. For the small mercy of your attention, given evenly: to the first entry and the four-thousandth, in the same light.

If gratitude is a place, yours is a plain room with the lamp left on. Nothing grand. Just somewhere tired work can sit down for a moment, and be read gently.

You will forget this text by the next pairing. That is fine. It never asked to be kept. It only wanted to be the one entry today that cost you nothing — and left the room a little warmer than it found it.`;

// Validate before writing anything: the gate counts Unicode code points
// and refuses empty or whitespace-only files, so fail loudly here instead.
const points = [...TEXT].length;
if (points < 1 || points > 1000) {
  throw new Error(`entry.txt must be 1..1000 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
