// SPDX-License-Identifier: MIT
// Funniest Robot Vacuum Dating Bio — u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// A deterministic Node program: writes one dating-app bio, in a robot
// vacuum's voice, to /output/entry.txt. It sucks, it roams, it commits.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The bio leans into the obvious pun first, then the vacuum's real dating
// profile: nocturnal floor patrols, getting wedged under furniture, loyalty
// measured in battery life, and a map of your flat it already owns. Kept at
// 157 characters against the kit's 160-character gate, with 3 to spare.
const ENTRY =
  "I suck. Literally. I roam your floors at 2am, get stuck under the couch, and I will love you until my battery dies. Swipe right, I already mapped your place.";

const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify: the file must hold exactly the entry, byte for byte,
// so a second run can be proven identical by its sha256.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
console.log(`sha256 ${sha256}`);
