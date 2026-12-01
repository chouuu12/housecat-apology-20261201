import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: one single sentence, a housecat's shameless apology for
// baptising the keyboard in coffee. The joke lands in the last few words.
const LINE =
  "Sorry I knocked your coffee onto the keyboard \u2014 the mug was parked in my sunbeam, and frankly the keys needed a drink more than you did.";

function main(): void {
  // Gate check, mirroring the sealed scorer: UTF-8 text, 1-200 chars,
  // a single non-blank line.
  const text = LINE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} chars, gate needs 1-200`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text + "\n", "utf8");
  chmodSync(file, 0o644);
}

main();
