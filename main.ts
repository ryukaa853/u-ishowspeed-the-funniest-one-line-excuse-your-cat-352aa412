// Table Privileges, Revoked — entry program (Node 22, stdlib only).
//
// One-line excuse in the cat's own voice. Drafts considered and cut:
// gravity did it / testing physics (stock, every entrant has one);
// the vase was where I planned to stare at nothing (good, but the
// object does the work, not the cat); serving the candle an eviction
// notice from my sun patch (concrete, but the twist arrives late).
// The winner keeps the classic slow push and the unbroken eye
// contact, then reframes the knock as an act of government: the mug
// was not knocked over, its table privileges were revoked. The cat
// is not sorry, not even slightly, and the line is quotable.
// The program writes exactly that text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't knock your mug over; I revoked its table privileges, one paw-push at a time, while maintaining eye contact.";

// The sealed scorer only accepts 1-280 characters of non-whitespace
// UTF-8 text. Validate before writing so a bad line fails loudly
// here instead of silently scoring 0. The brief also wants exactly
// one line, so newlines and tabs are refused too.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (line.includes("  ")) {
    throw new Error("entry line must not contain double spaces");
  }
  // The brief wants the excuse in the cat's own voice: first person,
  // unrepentant. A line that slips into third person or apologises
  // would lose on the judge's first criterion, so refuse it here.
  if (!line.startsWith("I ")) {
    throw new Error("entry line must open in the cat's first-person voice");
  }
  if (/sorry|apolog/i.test(line)) {
    throw new Error("the cat is not sorry; the line must not apologise");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
