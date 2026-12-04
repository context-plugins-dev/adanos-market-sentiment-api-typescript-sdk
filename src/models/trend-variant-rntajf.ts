import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
 * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
 * today).
 */
export const TrendVariantRntajf = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type TrendVariantRntajf = (typeof TrendVariantRntajf)[keyof typeof TrendVariantRntajf] | (string & {});

export const trendVariantRntajfSchema: EnumSchema<TrendVariantRntajf> =
  s.enumOf<TrendVariantRntajf>(TrendVariantRntajf);
