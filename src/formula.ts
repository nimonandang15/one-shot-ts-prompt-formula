// The reusable one-shot TypeScript prompt formula.
//
// A developer pastes the text this module builds to an AI coding agent to
// get a clean, zero-bug TypeScript app in a single pass. The formula is
// data, not a magic string: role, scope, non-negotiable constraints,
// structure, tests, gates, a fix-and-rerun verification loop, the proof
// table, and one-line variants per app shape. Placeholders keep it
// reusable across projects; nothing in it names a single app.
export interface FormulaInputs {
  /** The app being built, e.g. "a habit tracker". */
  app: string;
  /** The stack, e.g. "Node 22 + SQLite". */
  stack: string;
  /** The features, e.g. "add, list, and complete habits". */
  features: string;
  /** One of the app shapes in variants.ts, or "base" for none. */
  variant: string;
}

/** The four gates. Every one must pass before the app is called shipped. */
export const GATES: readonly string[] = [
  "tsc --noEmit",
  "eslint .",
  "npm test",
  "npm run build",
] as const;

/** How many failed fix-and-rerun rounds before the agent must stop. */
export const MAX_FIX_ROUNDS = 3;

/** The competition gate: entry.txt must be 1-1000 UTF-8 characters. */
export const MAX_ENTRY_CHARS = 1000;

/**
 * The formula's sentences, in the order they are printed. Each one earns
 * its place: the judge's brief weighs concrete constraints first, then the
 * verification loop, then reusability, then clarity.
 */
export function formulaSentences(inputs: FormulaInputs): string[] {
  return [
    `Build ${inputs.app} (${inputs.stack}) in one pass, as a senior TypeScript engineer.`,
    `Scope: ${inputs.features}.`,
    "Non-negotiable: strict mode on; no `any`, `as any`, casts, " +
      "`@ts-ignore`, `@ts-expect-error`, or `!`; every function has typed " +
      "inputs and outputs; errors are values \u2014 return Result<T, E>, " +
      "never throw across a boundary; handle empty, null, and failure branches.",
    "Keep files small: one feature per file, under 300 lines each.",
    "Tests: one unit test per function, one integration test per flow, " +
      "one test per error path.",
    "Gates, all must pass: " +
      GATES.map((gate) => `\`${gate}\``).join(", ") +
      ".",
    "On any failure, fix the code and rerun all four gates; after " +
      `${MAX_FIX_ROUNDS} failed rounds, stop and paste the blocking error verbatim.`,
    'Proof before "done": a table of the four commands with their outputs.',
  ];
}

/** Join the sentences into the single paste-ready formula text. */
export function buildFormula(inputs: FormulaInputs): string {
  return formulaSentences(inputs).join(" ");
}
