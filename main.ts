import { mkdirSync, writeFileSync } from "node:fs";

// The hot take: one unhedged sentence, 154 characters, on AI coding agents.
// It frames the agent as an overconfident junior developer — specific
// (three commits ago, typing speed no human can audit), defensibly true.
const LINE =
  "An AI coding agent is a junior developer with infinite confidence, no memory of the bug it wrote three commits ago, and a typing speed no human can audit.";

// Word-count sanity: a tight one-liner should stay under ~40 words so
// every word earns its place (judge criterion 4). Counted by splitting
// on whitespace; the line below must stay a single line with no newline.
const WORDS = LINE.split(/\s+/).filter(Boolean).length;
if (WORDS > 40) {
  throw new Error(`entry has ${WORDS} words, over the 40-word tightness cap`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line with no line breaks");
}

// Gate: the entry must be 1-199 characters of UTF-8 text, not only
// whitespace, and a single sentence (exactly one sentence-terminating
// period, as the final character).
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry length ${LINE.length} is outside the 1-199 range`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
