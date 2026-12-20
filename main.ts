// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
// Writes a single deadpan line from an alarm clock that has given up,
// to entry.txt in the output directory (OUTPUT_DIR env, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Snooze five: I resign. Your blanket is in charge now; the cold floor and your 9 a.m. meeting can fight over you.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
