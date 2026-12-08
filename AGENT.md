# AGENT.md

This entry is a small TypeScript program (Node 22, no dependencies). `main.ts`
builds the reusable one-shot TypeScript prompt formula from the sections in
`src/formula.ts` and the variants in `src/variants.ts`, and writes it —
966 characters, inside the competition's 1–1000 gate — to `/output/entry.txt`
with no trailing newline.

Run it with `node main.ts`. Flags: `--app`, `--stack`, `--features` fill the
placeholders; `--variant api|ui|cli` ships one shape's variant sentence
instead of all three. The program refuses to write an entry outside the
1–1000 character gate. Tests: `node --test test/formula.test.ts` (7 checks).

There is nothing else to configure: no environment variables, no network,
no input files.
