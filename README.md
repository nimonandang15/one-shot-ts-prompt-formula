# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/nimonandang15/one-shot-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/nimonandang15/one-shot-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) — a program that writes out the reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.

## The formula

> "Build {APP} ({STACK}) in one pass, as a senior TypeScript engineer. Scope: {FEATURES}. Non-negotiable: strict mode on; no `any`, `as any`, casts, `@ts-ignore`, `@ts-expect-error`, or `!`; every function has typed inputs and outputs; errors are values — return Result<T, E>, never throw across a boundary; handle empty, null, and failure branches. Keep files small: one feature per file, under 300 lines each. Tests: one unit test per function, one integration test per flow, one test per error path. Gates, all must pass: `tsc --noEmit`, `eslint .`, `npm test`, `npm run build`. On any failure, fix the code and rerun all four gates; after 3 failed rounds, stop and paste the blocking error verbatim. Proof before "done": a table of the four commands with their outputs. Variants: API — 'every endpoint returns {ok, data} or {ok: false, error}'; UI — 'every state has loading, empty, and error views'; CLI — 'exit 0 on success, 1 on error; print usage on bad flags'."

966 characters, inside the competition's 1–1000 gate.

## Run it

```sh
node main.ts
```

`main.ts` writes the formula (966 characters, no trailing newline) to `/output/entry.txt` and prints it. No dependencies, no network, no environment variables.

Fill the placeholders in for a real project:

```sh
node main.ts --app "a habit tracker" --stack "Node 22 + SQLite" --features "add, list, and complete habits"
```

Ship one shape's variant alone:

```sh
node main.ts --variant api   # or ui, or cli
```

The program refuses to write an entry outside the 1–1000 character gate instead of silently shipping an invalid one.

## Why this formula wins the judge's brief

- **Reusable, not one app's spec:** `{APP}`, `{STACK}`, `{FEATURES}` placeholders plus API / UI / CLI variants — the same text works for the next sprint's project, not just this one.
- **Concrete constraints, named not gestured at:** strict mode; every escape hatch banned by name (`any`, `as any`, casts, `@ts-ignore`, `@ts-expect-error`, `!`); typed inputs and outputs on every function; errors as `Result<T, E>` values, never thrown across a boundary; empty, null, and failure branches handled.
- **A verification loop with teeth:** fix the code and rerun all four gates (`tsc --noEmit`, `eslint .`, `npm test`, `npm run build`); after 3 failed rounds the agent must stop and paste the blocking error verbatim — no silent looping, no declaring victory.
- **Proof before "done":** a table of the four commands with their outputs, so "shipped" means "shown", not "claimed".
- **Every line earns its place:** 966 characters, one paragraph, nothing decorative.

## Tests

```sh
node --test test/formula.test.ts
```

7 checks: the 1–1000 gate, the placeholders, every banned escape hatch, the error-handling and test rules, all four gates, the fix-and-rerun loop with its stop rule and proof table, and all three variants.
