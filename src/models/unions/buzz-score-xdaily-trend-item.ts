import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields are
 * already filled
 */
export type BuzzScoreXDailyTrendItem = number;

export const buzzScoreXDailyTrendItemInternalSchema: Schema<BuzzScoreXDailyTrendItem> =
  s.of<BuzzScoreXDailyTrendItem>(s.union([s.float64()]));

export const buzzScoreXDailyTrendItemSchema: Schema<BuzzScoreXDailyTrendItem> = s.lazySchema(() =>
  s.of<BuzzScoreXDailyTrendItem>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
