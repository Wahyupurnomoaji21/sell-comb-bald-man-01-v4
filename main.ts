/**
 * Sell a Comb to a Bald Man in One Line — entry v4 ("Tangle-free guarantee").
 *
 * The program writes exactly one sales line to <output>/entry.txt.
 * The line sells a comb to a bald man by leaning into the mismatch itself:
 * a comb whose proudest feature — it never tangles — is guaranteed by the
 * one thing a bald head has left: nothing to snag on. The offer stays dead
 * straight (thing, price, reason, nudge) and the laugh lands in the last
 * few words, where the money-back promise covers a failure that cannot
 * happen.
 *
 * Rules enforced here, matching the competition gate:
 *   - entry.txt holds 1..199 characters, a single line, no leading or
 *     trailing whitespace, no trailing newline;
 *   - every path is built from import.meta.url or MAKEFUN_OUTPUT_DIR,
 *     never from a relative path, so the grader can run this from any
 *     working directory.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SALES_LINE =
  "Tangle-free comb, $6.99 \u2014 guaranteed never to snag, because there\u2019s nothing left to snag. Buy one, zero tangles or your money back.";

const MAX_CHARS = 199;
const OUTPUT_NAME = "entry.txt";

/** Every rule the gate checks, reported as a list of failures (empty = valid). */
function findProblems(line: string): string[] {
  const problems: string[] = [];
  if (line.length === 0) problems.push("entry is empty");
  if ([...line].length > MAX_CHARS)
    problems.push(`entry is ${[...line].length} characters, over the ${MAX_CHARS} limit`);
  if (line !== line.trim()) problems.push("entry has leading or trailing whitespace");
  if (line.includes("\n") || line.includes("\r"))
    problems.push("entry spans more than one line");
  // A pitch is only a pitch if the buyer can act on it: it must name a price.
  if (!line.includes("$")) problems.push("entry names no price");
  return problems;
}

/** Output directory: MAKEFUN_OUTPUT_DIR wins, else ./output next to main.ts. */
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") return resolve(fromEnv);
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const problems = findProblems(SALES_LINE);
  if (problems.length > 0) {
    for (const problem of problems) console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_NAME);
  writeFileSync(target, SALES_LINE, "utf8");
  console.log(
    `wrote ${target}: ${[...SALES_LINE].length} characters, ` +
      `${Buffer.byteLength(SALES_LINE, "utf8")} bytes, one line`,
  );
}

main();
