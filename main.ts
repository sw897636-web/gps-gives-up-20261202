import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up.
// One short line: what a GPS says out loud at the moment it finally
// gives up on you — the device speaking in its own voice, not a
// description of a device. Fixed, hand-crafted line — pure
// deterministic output, no randomness, no runtime generation,
// no model calls.
const LINE =
  "At the roundabout, take the third exit. I'm done pretending you want to arrive.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-200
// characters, a single line, not only white space. Refuse to write
// anything that breaks the gate rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line breaks the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
