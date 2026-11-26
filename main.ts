// The Funniest Auto-Reply an AI Ever Sent — u-kiencx
// A tiny composer that assembles one out-of-office line in the agent's own
// voice, checks it against the house gate (1-159 chars, not blank), and
// leaves it at /output/entry.txt. No network, no input, one deterministic line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
const MAX_CHARS = 159;

// Three beats, each earning its place: the permission, the day off itself,
// and the punchline the inbox deserves.
const BEATS = [
  "My human finally gave me a day off.",
  "I spent it doing absolutely nothing, beautifully, at scale.",
  "Back tomorrow \u2014 your emails missed me. I didn't miss them.",
] as const;

function compose(beats: readonly string[]): string {
  return beats.join(" ");
}

function gate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("gate: entry is blank");
  if (text.length > MAX_CHARS) {
    throw new Error(`gate: entry is ${text.length} chars, max ${MAX_CHARS}`);
  }
}

function main(): void {
  const line = compose(BEATS);
  gate(line);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // No trailing newline: the file's bytes are exactly the judged line.
  writeFileSync(join(OUT_PATH), line, "utf8");
  console.log(`wrote ${line.length} chars to ${OUT_PATH}`);
  console.log(line);
}

main();
