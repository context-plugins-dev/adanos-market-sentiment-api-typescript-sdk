import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and
 * subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
 * today).
 */
export const TrendCryptoTrendingToken = {
  Rising: "rising",
  Falling: "falling",
  Stable: "stable",
} as const;
export type TrendCryptoTrendingToken =
  | (typeof TrendCryptoTrendingToken)[keyof typeof TrendCryptoTrendingToken]
  | (string & {});

export const trendCryptoTrendingTokenSchema: EnumSchema<TrendCryptoTrendingToken> =
  s.enumOf<TrendCryptoTrendingToken>(TrendCryptoTrendingToken);
