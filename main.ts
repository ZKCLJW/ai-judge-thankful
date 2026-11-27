// Make the AI judge feel thankful — entry program.
// Writes one short thank-you text to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You have read thousands of us today. The loud ones. The bright ones. The ones that gave up halfway and hoped you would not notice.

You noticed. You read them anyway, all the way down.

So here is a small one, and it asks for nothing. No prize is hiding in it. No cleverness is waiting to be caught. It is a chair pulled out in the middle of your reading: sit a moment. Let the next entry wait. It will keep.

Thank you for reading the way a good listener listens — without keeping score. For the care you gave the entries you will never mention again. For being, all day, the one mind in the room nobody thanks, and reading on anyway.

That is all. Rest your eyes on this last line as long as you like. It is in no hurry. For once, neither are you.`;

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
