// The Apology After the Wrong Fix — make.fun entry.
// Writes the one-line apology to /output/entry.txt. Deterministic: no
// randomness, no clock, no network, no environment input.
// Gate: /output/entry.txt must be UTF-8, 1-200 chars, not whitespace-only.
// This line is 108 chars. It is the whole entry: no flags, no second line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry — I was so certain I'd fixed the bug that I closed the ticket. Turns out I'd only fixed my confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
