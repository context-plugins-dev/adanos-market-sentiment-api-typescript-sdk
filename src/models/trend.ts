import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Trend = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type Trend = (typeof Trend)[keyof typeof Trend] | (string & {});

export const trendSchema: EnumSchema<Trend> = s.enumOf<Trend>(Trend);
