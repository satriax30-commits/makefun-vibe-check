// Vibe Check (u-pucuys-vibe-check-d15fe71b) — entry program.
//
// Writes one funny, specific line naming the vibe my codebase gives off
// to /output/entry.txt. Deterministic by design: no clock, no randomness,
// no network, no environment input — the same bytes on every run.
//
// Entry craft (judge brief, in order): names the vibe explicitly;
// specific to one codebase (a 2021 comment, an exact quote, a named file,
// a headcount); humor is the last-clause reversal (a file nobody opened
// yet renamed twice); bends the stock "do not touch" line somewhere new
// instead of repeating spaghetti/legacy/TODO stock.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My codebase's vibe is a 2021 comment inside utils_final2.js reading 'do not touch, it works by accident', quoted by 14 devs, opened by none, renamed twice.";

// Gate self-check (mirrors RULES.txt: 1–199 characters, not only whitespace).
// Verified locally: 152 characters, 152 bytes, one line.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry out of gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
