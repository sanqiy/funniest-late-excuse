// funniest-late-excuse — main.ts
// Writes one original, one-line excuse for being late to /output/entry.txt
// and prints it to stdout. Gate: UTF-8 text, 1–120 characters, exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I followed a hearse for twelve minutes because overtaking felt like tempting fate.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, EXCUSE + "\n", "utf8");
console.log(EXCUSE);
