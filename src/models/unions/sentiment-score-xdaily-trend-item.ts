import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for the day */
export type SentimentScoreXDailyTrendItem = number;

export const sentimentScoreXDailyTrendItemInternalSchema: Schema<SentimentScoreXDailyTrendItem> =
  s.of<SentimentScoreXDailyTrendItem>(s.union([s.float64()]));

export const sentimentScoreXDailyTrendItemSchema: Schema<SentimentScoreXDailyTrendItem> = s.lazySchema(() =>
  s.of<SentimentScoreXDailyTrendItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
