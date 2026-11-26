import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dog Reviews the Mailman — one funny one-line review a dog gives the mailman.
// The dog's grievance: letters for the humans, nothing for him — so he eats
// the mail and calls it a service charge. Small triumph, dog's own logic.
const LINE =
  "He leaves letters for the humans and nothing for me. I have eaten three of his letters. Consider it a service charge.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Written byte-exact: the line alone, no trailing newline, 117 characters,
// inside the brief's 1–200 character gate.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
