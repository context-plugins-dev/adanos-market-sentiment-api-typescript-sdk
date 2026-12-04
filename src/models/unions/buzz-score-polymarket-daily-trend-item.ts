import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Buzz score on this date; null when neither a daily aggregate nor a live fallback could be
 * computed for this date
 */
export type BuzzScorePolymarketDailyTrendItem = number;

export const buzzScorePolymarketDailyTrendItemInternalSchema: Schema<BuzzScorePolymarketDailyTrendItem> =
  s.of<BuzzScorePolymarketDailyTrendItem>(s.union([s.float64()]));

export const buzzScorePolymarketDailyTrendItemSchema: Schema<BuzzScorePolymarketDailyTrendItem> =
  s.lazySchema(() =>
    s.of<BuzzScorePolymarketDailyTrendItem>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
