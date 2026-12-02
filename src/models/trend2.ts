import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and
 * author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
 */
export const Trend2 = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type Trend2 = (typeof Trend2)[keyof typeof Trend2] | (string & {});

export const trend2Schema: EnumSchema<Trend2> = s.enumOf<Trend2>(Trend2);
