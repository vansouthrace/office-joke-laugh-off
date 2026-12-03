// One-Line Office Joke Laugh-Off — entry program.
// Writes a single original office joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our manager said the deadline is flexible, then scheduled a meeting to watch it bend.";

// The gate requires 1-200 characters of non-whitespace text, one line.
if (JOKE.length < 1 || JOKE.length > 200 || !JOKE.trim() || JOKE.includes("\n")) {
  throw new Error(`Joke fails the entry gate: ${JOKE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE);
