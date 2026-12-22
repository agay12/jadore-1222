import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Inspired-by J'adore (30 ml, kitchen scale):\\n" +
  "Top: 4 drops bergamot, 2 drops pear accord.\\n" +
  "Heart: 6 drops jasmine sambac absolute, 4 drops ylang-ylang, 3 drops rose absolute.\\n" +
  "Base: 8 drops musk, 5 drops sandalwood, 3 drops vanilla absolute in 8 g perfumer's alcohol.\\n" +
  "Order: bases first, heart, then top; swirl - never shake.\\n" +
  "Macerate 4 weeks, dark cupboard, weekly swirl. Patch test 24 h on inner elbow before wear.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + ": " + ENTRY_TEXT.length + " chars");
