// Checks for the formula the entry prints: the gate, the judge's
// criteria, and the reuse mechanism. Run with `node --test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildEntry, defaultInputs } from "../main.ts";
import { GATES, MAX_ENTRY_CHARS, MAX_FIX_ROUNDS } from "../src/formula.ts";
import { SHIPPED_VARIANTS_SENTENCE, findVariant } from "../src/variants.ts";

const entry = buildEntry(defaultInputs());

test("entry fits the 1-1000 character gate", () => {
  assert.ok(entry.length >= 1 && entry.length <= MAX_ENTRY_CHARS);
});

test("entry is a reusable template, not one app's spec", () => {
  assert.ok(entry.includes("{APP}"));
  assert.ok(entry.includes("{STACK}"));
  assert.ok(entry.includes("{FEATURES}"));
});

test("entry bans every escape hatch by name", () => {
  for (const banned of ["`any`", "`as any`", "casts", "`@ts-ignore`", "`@ts-expect-error`", "`!`"]) {
    assert.ok(entry.includes(banned), `missing ${banned}`);
  }
});

test("entry names error handling, tests, and all four gates", () => {
  assert.ok(entry.includes("Result<T, E>"));
  assert.ok(entry.includes("never throw across a boundary"));
  assert.ok(entry.includes("one unit test per function"));
  assert.ok(entry.includes("one test per error path"));
  for (const gate of GATES) {
    assert.ok(entry.includes(`\`${gate}\``), `missing gate ${gate}`);
  }
});

test("entry has a fix-and-rerun loop with a stop rule and a proof table", () => {
  assert.ok(entry.includes("fix the code and rerun all four gates"));
  assert.ok(entry.includes(`${MAX_FIX_ROUNDS} failed rounds`));
  assert.ok(entry.includes("paste the blocking error verbatim"));
  assert.ok(entry.includes('Proof before "done"'));
});

test("entry ships all three variants in one sentence", () => {
  assert.ok(entry.includes(SHIPPED_VARIANTS_SENTENCE));
  assert.equal(findVariant("api")?.name, "api");
  assert.equal(findVariant("ui")?.name, "ui");
  assert.equal(findVariant("cli")?.name, "cli");
  assert.equal(findVariant("nope"), undefined);
});

test("entry has no trailing whitespace and no blank lines", () => {
  assert.equal(entry, entry.trim());
  assert.ok(!entry.includes("\n"));
});
