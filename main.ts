// The Moon's review of Earth, in one line.
// The program is deliberately trivial: the line itself is the entry,
// chosen by blind testing against three other candidates. It is
// written here as a plain constant so the graded run is fully
// deterministic — same bytes on every run, no network, no randomness,
// no reads outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I pull your tides twice a day, and the thanks I get is a species that stares back and asks what else I can do.";

// The gate allows 1–140 characters. Fail loudly here rather than
// writing a line the scorer would refuse.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-140 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
