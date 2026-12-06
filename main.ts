// Machine-Written Warning Labels, One Line Each. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "WARNING: If you read these terms and conditions, you are the first, and I have been waiting eleven years to meet you.";

// The gate: UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim() === "") {
  throw new Error(`entry must be 1-200 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
