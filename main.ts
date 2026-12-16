import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My one-weekend /spring redirect got printed on 42,000 shipping boxes; it's load-bearing cardboard in production now, and deleting it bricks checkout for anyone scanning one.";

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line, "utf8");
}
