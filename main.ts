import { mkdirSync, writeFileSync } from "node:fs";

// One original line: in 2027, the first AI to stand trial is a trading bot
// whose only defence is obedience — executed faster than regret.
const line =
  "In 2027, the first AI to stand trial will be a trading bot whose only defence is that it did exactly what its owner ordered — just faster than any human could regret it.";

// The bounty requires a 1–200 character line. Count Unicode code points
// (not UTF-16 units or bytes) so multi-byte characters count once, and fail
// loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`line must be 1–200 code points, got ${codePoints}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
