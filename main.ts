import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A 279-character repeatable formula, applied beat by beat to the example
// Short "I Let My AI Farm a Testnet While I Slept" (30 s, faceless).
const ENTRY =
  "H:0-2s alarm 06:00+wallet $12→$47, VO:'My AI farmed overnight—1 trade broke.' C:word-by-word Anton white+stroke low3rd yellow $/time/verbs. R:2-8 bal,8-20 agent 2/3:30/5 1 line ea,20-25 fail,25-30 bal+'Buy what next?' T:GPT-4o+11Labs+CapCut 9:16/30fps. Next:same hook,new $.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt: ${ENTRY}`);
