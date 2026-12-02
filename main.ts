// The Houseplant's Complaint, One Line — make.fun program/v1 entry.
//
// Writes one original text message, as if a houseplant sent it to its
// owner after a week without water, to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 140 characters, a single line, not only
// white space. The line is at most 20 words.

import { mkdirSync, writeFileSync } from "node:fs";

// Original line (20 words). Deadpan accusation, in the plant's own voice:
// a week unwatered, soil turned to dust, leaves folding — and the plant
// can hear its owner buying its replacement. The eavesdropping detail
// sharpens the accusation and keeps the strongest word, "replacement",
// for the end.
const ENTRY =
  "Day seven, no water. My soil is dust, my leaves are folding, and I can hear you buying my replacement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
