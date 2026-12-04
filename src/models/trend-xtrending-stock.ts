import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Activity momentum over the current 3 UTC days vs previous 3 UTC days, not price movement. */
export const TrendXTrendingStock = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type TrendXTrendingStock =
  | (typeof TrendXTrendingStock)[keyof typeof TrendXTrendingStock]
  | (string & {});

export const trendXTrendingStockSchema: EnumSchema<TrendXTrendingStock> =
  s.enumOf<TrendXTrendingStock>(TrendXTrendingStock);
