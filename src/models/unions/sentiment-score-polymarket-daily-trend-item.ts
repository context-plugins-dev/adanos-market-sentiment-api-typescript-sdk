import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Outcome-aware implied sentiment on this date; can come from orderbook evidence or legacy traded
 * price evidence, null when no sentiment evidence exists
 */
export type SentimentScorePolymarketDailyTrendItem = number;

export const sentimentScorePolymarketDailyTrendItemInternalSchema: Schema<SentimentScorePolymarketDailyTrendItem> =
  s.of<SentimentScorePolymarketDailyTrendItem>(s.union([s.float64()]));

export const sentimentScorePolymarketDailyTrendItemSchema: Schema<SentimentScorePolymarketDailyTrendItem> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketDailyTrendItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
