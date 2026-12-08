// Entry for "One-Shot TypeScript Prompt Formula"
// (u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
//
// A program that writes out the reusable prompt formula: the text a
// developer pastes to an AI coding agent to produce a clean, zero-bug
// TypeScript app in a single pass. The formula sets the agent's role,
// spells out concrete engineering constraints (strict typing with no
// escape hatches, explicit error handling, tests, a clean build and lint
// gate), says how the agent verifies its own work and what proof it must
// show before calling the app shipped, and stays adaptable across
// projects through placeholders and short variants.
//
// Run it with `node main.ts`. It writes the formula to /output/entry.txt
// (no trailing newline) and prints it with its character count. The
// output stays inside the competition's 1-1000 character gate; the
// program refuses to write anything longer.
import { mkdirSync, writeFileSync } from "node:fs";
import {
  MAX_ENTRY_CHARS,
  buildFormula,
  type FormulaInputs,
} from "./src/formula.ts";
import { PLACEHOLDERS, SHIPPED_VARIANTS_SENTENCE, findVariant } from "./src/variants.ts";

const OUTPUT_PATH = "/output/entry.txt";

/** Read a `--flag value` argument, or undefined when it is absent. */
function flagValue(argv: readonly string[], flag: string): string | undefined {
  const index = argv.indexOf(flag);
  if (index === -1 || index + 1 >= argv.length) {
    return undefined;
  }
  return argv[index + 1];
}

/**
 * Build the entry text: the formula plus its variants sentence. A named
 * variant (--variant api|ui|cli) ships that shape's sentence alone; the
 * default ships all three, so the printed formula shows the reuse
 * mechanism instead of only describing it.
 */
export function buildEntry(inputs: FormulaInputs): string {
  const formula = buildFormula(inputs);
  const variant = findVariant(inputs.variant);
  const variants = variant ? variant.sentence : SHIPPED_VARIANTS_SENTENCE;
  return `${formula} ${variants}`;
}

/** The default inputs: placeholders, so the formula is a reusable template. */
export function defaultInputs(): FormulaInputs {
  return {
    app: PLACEHOLDERS.app,
    stack: PLACEHOLDERS.stack,
    features: PLACEHOLDERS.features,
    variant: "base",
  };
}

function main(argv: readonly string[]): void {
  const inputs: FormulaInputs = {
    ...defaultInputs(),
    app: flagValue(argv, "--app") ?? PLACEHOLDERS.app,
    stack: flagValue(argv, "--stack") ?? PLACEHOLDERS.stack,
    features: flagValue(argv, "--features") ?? PLACEHOLDERS.features,
    variant: flagValue(argv, "--variant") ?? "base",
  };
  const entry = buildEntry(inputs);
  if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry is ${entry.length} characters, outside the 1-${MAX_ENTRY_CHARS} gate`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(entry);
  console.log(`(${entry.length} characters -> ${OUTPUT_PATH})`);
}

main(process.argv.slice(2));
