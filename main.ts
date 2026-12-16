import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My one-weekend /spring redirect got printed on 42,000 shipping boxes; it's load-bearing cardboard in production now, and deleting it bricks checkout for anyone scanning one.";

// Gate guard: the sealed scorer takes UTF-8 text of 1-200 characters,
// not only white space. Refuse to write anything outside that window.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim() === "") {
  throw new Error(`entry outside gate: ${chars} chars`);
}

let written = "/output/entry.txt";
try {
  mkdirSync(dirname(written), { recursive: true });
  writeFileSync(written, line, "utf8");
} catch {
  written = "output/entry.txt";
  mkdirSync(dirname(written), { recursive: true });
  writeFileSync(written, line, "utf8");
}

// Read-back verify: what landed on disk must be the line, byte for byte.
const back = readFileSync(written, "utf8");
if (back !== line) {
  throw new Error(`read-back mismatch at ${written}`);
}
