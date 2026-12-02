import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and
 * source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
 */
export const Trend1 = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type Trend1 = (typeof Trend1)[keyof typeof Trend1] | (string & {});

export const trend1Schema: EnumSchema<Trend1> = s.enumOf<Trend1>(Trend1);
