import { mkdirSync, writeFileSync } from "node:fs";

// The Most Honest Warning Label for Humans — one line, plain text.
// Revised line: shorter and punchier than the sleep draft. "I'm five
// minutes away" is a lie almost everyone has told, and the twist —
// still at home — lands instantly and is repeatable to a friend.
const LINE =
  "WARNING: This human is five minutes away and has not left the house yet.";

// Gate: 1-180 chars, single line, at most 25 words.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS > 25) {
  throw new Error(`entry must be at most 25 words, got ${WORDS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
