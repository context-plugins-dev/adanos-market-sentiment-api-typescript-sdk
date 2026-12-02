import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Activity momentum over the current 3 UTC days vs previous 3 UTC days, not price movement. */
export const Trend6 = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type Trend6 = (typeof Trend6)[keyof typeof Trend6] | (string & {});

export const trend6Schema: EnumSchema<Trend6> = s.enumOf<Trend6>(Trend6);
