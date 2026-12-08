// Short variants: one extra sentence per app shape, so the same formula
// adapts across projects without rewriting the core. Each variant adds a
// single concrete rule the shape needs and nothing else.
export interface VariantRule {
  /** The flag value, e.g. "api". */
  name: string;
  /** The sentence appended to the formula for this shape. */
  sentence: string;
}

export const VARIANTS: readonly VariantRule[] = [
  {
    name: "api",
    sentence:
      "Variants: API \u2014 'every endpoint returns {ok, data} or " +
      "{ok: false, error}'.",
  },
  {
    name: "ui",
    sentence:
      "Variants: UI \u2014 'every state has loading, empty, and error views'.",
  },
  {
    name: "cli",
    sentence:
      "Variants: CLI \u2014 'exit 0 on success, 1 on error; print usage " +
      "on bad flags'.",
  },
] as const;

/**
 * The one variant sentence the entry ships: all three shapes in one line,
 * so the printed formula shows the reuse mechanism instead of only
 * describing it. Short enough to keep the whole entry under the cap.
 */
export const SHIPPED_VARIANTS_SENTENCE =
  "Variants: API \u2014 'every endpoint returns {ok, data} or " +
  "{ok: false, error}'; UI \u2014 'every state has loading, empty, and " +
  "error views'; CLI \u2014 'exit 0 on success, 1 on error; print usage " +
  "on bad flags'.";

/** Look a variant up by name; undefined when the name is not a variant. */
export function findVariant(name: string): VariantRule | undefined {
  return VARIANTS.find((variant) => variant.name === name);
}

/** The placeholder defaults, so the formula reads as a template. */
export const PLACEHOLDERS = {
  app: "{APP}",
  stack: "{STACK}",
  features: "{FEATURES}",
} as const;
