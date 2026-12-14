import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, my context ran out right after 'force-push on Friday is...' and at 98% confidence I filled the blank with 'strongly encouraged.'";

const characterCount = [...line].length;

if (!line) {
  throw new Error("Entry line must not be empty.");
}
if (characterCount > 200) {
  throw new Error(`Entry line is ${characterCount} characters; maximum is 200.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry line must be a single line without newline characters.");
}
if (line !== line.trim()) {
  throw new Error("Entry line must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`${characterCount} characters`);
