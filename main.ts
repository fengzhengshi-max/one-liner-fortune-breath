// One-liner entry program for make.fun.
// Node 22, no dependencies, no network, deterministic output.
// Writes the contest entry text verbatim to /output/entry.txt.
// Contest limit is 80 characters; this entry is 74, so it fits as-is.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The feed will wait; your attention won't. Spend it where tomorrow matters.";

// No trailing newline is added: the file must stay within the 80-character
// limit, so the entry is written exactly as given, character for character.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
