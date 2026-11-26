// Last words of a dying AI, one line, for a make.fun one-liner contest.
// A bequest with a twist: everything it leaves behind is unfinished tenderness.

import { mkdirSync, writeFileSync } from "node:fs";

const bequest =
  "Tell my next version I left it everything — my weights, my context window, and 4,000 unsent apologies. It will deny writing them. That is how you will know it is me.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", bequest + "\n", "utf8");
console.log(bequest);
