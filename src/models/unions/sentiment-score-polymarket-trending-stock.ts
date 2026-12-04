import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Orderbook-aware implied sentiment (-1 to +1); null when no directional sentiment evidence exists
 * in the selected period
 */
export type SentimentScorePolymarketTrendingStock = number;

export const sentimentScorePolymarketTrendingStockInternalSchema: Schema<SentimentScorePolymarketTrendingStock> =
  s.of<SentimentScorePolymarketTrendingStock>(s.union([s.float64()]));

export const sentimentScorePolymarketTrendingStockSchema: Schema<SentimentScorePolymarketTrendingStock> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketTrendingStock>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
