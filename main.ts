import { mkdirSync, writeFileSync } from "node:fs";

// The Dog Reviews the Mailman — exactly one line, under 200 characters.
// Judge brief (kit RULES.txt): funniest one-line review a dog gives the
// mailman, weighed in order: (1) on-topic dog review of the mailman,
// (2) the dog's side of the visit — grievance, bribe, suspicion or small
// triumph, (3) a dog's voice with a dog's priorities and vocabulary,
// (4) one line, tight and complete, with a turn at the end, (5) the laugh
// comes from this dog and this mailman, not a generic pun.
// The line: the dog barks, the mailman flinches, the letters fall — and
// for one glorious second the dog IS the postman. Small triumph, then the
// five-star punchline lands at the end.
export const LINE =
  "I barked, he flinched, the letters fell, and for one glorious second I was the postman. Five stars, best shift ever.";

// The gate allows 1..200 characters and exactly one line: refuse to write
// an invalid entry rather than ship a file the judge never sees. Also
// refuse leading/trailing whitespace — a stray space would count against
// the 200-character budget and look sloppy on the bounty page — and any
// double space, which would waste characters on nothing. The line must
// stay on-brief: it names the mailman (postman) and the dog's own action.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE !== LINE.trim() ||
  LINE.includes("  ") ||
  !/postman/i.test(LINE) ||
  !/bark/i.test(LINE)
) {
  console.error(`invalid entry: ${LINE.length} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
