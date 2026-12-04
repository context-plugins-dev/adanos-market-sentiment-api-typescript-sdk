import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and
 * source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
 */
export const TrendVariantPaybiv = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type TrendVariantPaybiv = (typeof TrendVariantPaybiv)[keyof typeof TrendVariantPaybiv] | (string & {});

export const trendVariantPaybivSchema: EnumSchema<TrendVariantPaybiv> =
  s.enumOf<TrendVariantPaybiv>(TrendVariantPaybiv);
