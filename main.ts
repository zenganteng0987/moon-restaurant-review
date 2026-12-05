// One-Sentence Moon Restaurant Review
// Competition: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// Writes a single-sentence restaurant review of the Moon, as if the diner
// has just eaten there, to /output/entry.txt (UTF-8, 1-240 characters).
//
// The sentence turns on ONE comic idea: a tasting menu that is seven
// courses of dust in different lighting, each paired with a fresh vacuum.
// Everything else in the sentence serves that idea: the long journey to
// the table, the one-star verdict, and the Earthrise from the window seat
// as the closing turn that almost earns the star back.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Three days' travel for a table booked six months out, and the tasting menu was seven courses of dust in different lighting, each paired with a fresh vacuum — one star, though the Earthrise from the window seat nearly earns it back.";

const MAX_CHARS = 240;

if (REVIEW.length === 0 || REVIEW.trim().length === 0) {
  throw new Error("review must not be empty or whitespace only");
}
if (REVIEW.length > MAX_CHARS) {
  throw new Error(
    `review is ${REVIEW.length} characters, over the ${MAX_CHARS} limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote /output/entry.txt (${REVIEW.length} characters)`);
