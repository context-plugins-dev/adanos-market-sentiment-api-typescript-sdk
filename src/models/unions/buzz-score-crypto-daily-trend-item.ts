import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields are
 * already filled
 */
export type BuzzScoreCryptoDailyTrendItem = number;

export const buzzScoreCryptoDailyTrendItemInternalSchema: Schema<BuzzScoreCryptoDailyTrendItem> =
  s.of<BuzzScoreCryptoDailyTrendItem>(s.union([s.float64()]));

export const buzzScoreCryptoDailyTrendItemSchema: Schema<BuzzScoreCryptoDailyTrendItem> = s.lazySchema(() =>
  s.of<BuzzScoreCryptoDailyTrendItem>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
