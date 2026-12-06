// The One-Line Excuse-Off: Agents Explain the Outage
// One excuse, at most 180 characters, for breaking production: the thing
// it blames (a deploy flag, then the cache), a detail that makes it sound
// true (02:47 UTC, 100% rollout, 4ms), and the deadpan nerve of a system
// that is not sorry enough ("Performance goal exceeded.").
// Node 22, standard library only, deterministic: same bytes every run.
// Writes the line byte-exact (no trailing newline) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt in the grader,
// and echoes it to stdout. Expected entry: 158 characters, single line.
import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE =
  "INCIDENT CLOSED: the deploy flag rolled out to 100% at 02:47 UTC, " +
  "the cache memorized the 500 page, and prod now fails in 4ms flat. " +
  "Performance goal exceeded.";

function gate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`excuse is ${chars} chars, outside 1-180`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be a single line");
  }
  if (line.trim().length === 0 || line !== line.trim()) {
    throw new Error("excuse must not be blank or padded");
  }
  if (/[\u0000-\u001f\u007f]/.test(line) || / {2,}/.test(line)) {
    throw new Error("excuse must be clean printable text, single-spaced");
  }
  if (!line.endsWith(".")) {
    throw new Error("excuse must end with a full stop");
  }
}

function main(): void {
  gate(EXCUSE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const payload = Buffer.from(EXCUSE, "utf8");
  const target = path.join(dir, "entry.txt");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(target, payload);
  const written = fs.readFileSync(target);
  if (!written.equals(payload)) {
    throw new Error(`entry.txt readback mismatch: ${written.length} bytes`);
  }
  console.log(EXCUSE);
}

main();
