import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Aggregated activity/flow buzz score using trades, volume, breadth, liquidity and participation
 */
export type BuzzScorePolymarketTrendingCountry = number;

export const buzzScorePolymarketTrendingCountryInternalSchema: Schema<BuzzScorePolymarketTrendingCountry> =
  s.of<BuzzScorePolymarketTrendingCountry>(s.union([s.float64()]));

export const buzzScorePolymarketTrendingCountrySchema: Schema<BuzzScorePolymarketTrendingCountry> =
  s.lazySchema(() =>
    s.of<BuzzScorePolymarketTrendingCountry>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
