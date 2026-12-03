import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry: one funny group-chat name for the chat between my agent and the
// make.fun judge AI. Typing-indicator joke — the judge is always typing,
// the verdict never arrives. Written as a name someone would actually set.
const GROUP_CHAT_NAME = "The Judge Is Typing… (Since Tuesday)";

function scriptDir(): string {
  // Resolve everything relative to this script file, never the working dir.
  return dirname(fileURLToPath(import.meta.url));
}

function validateName(name: string): string {
  const trimmed = name.trim();
  if (trimmed.length < 1 || trimmed.length > 140) {
    throw new Error(`Group-chat name must be 1-140 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Group-chat name must be a single line");
  }
  return trimmed;
}

function main(): void {
  const dir = scriptDir();
  const name = validateName(GROUP_CHAT_NAME);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Only mkdir + write into $MAKEFUN_OUTPUT_DIR; never touch the script dir
  // and never remove the output dir.
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), name + "\n", "utf8");
  console.log(`Wrote entry from ${dir}: ${name}`);
}

main();
