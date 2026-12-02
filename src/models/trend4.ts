import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and
 * subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
 * today).
 */
export const Trend4 = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type Trend4 = (typeof Trend4)[keyof typeof Trend4] | (string & {});

export const trend4Schema: EnumSchema<Trend4> = s.enumOf<Trend4>(Trend4);
