import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: a cat's one-line complaint about the laser pointer.
const ENTRY =
  "He waves the red dot, I catch it, and he laughs like I lost. There is no dot, Kevin. There never was.";

// Defensive guard: the bounty entry must be a single line of 1-140 chars.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error("ENTRY must be a single line of 1-140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the written file matches the entry exactly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match ENTRY");
}
