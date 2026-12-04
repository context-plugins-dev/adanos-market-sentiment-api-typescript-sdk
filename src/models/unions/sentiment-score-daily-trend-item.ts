import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this date */
export type SentimentScoreDailyTrendItem = number;

export const sentimentScoreDailyTrendItemInternalSchema: Schema<SentimentScoreDailyTrendItem> =
  s.of<SentimentScoreDailyTrendItem>(s.union([s.float64()]));

export const sentimentScoreDailyTrendItemSchema: Schema<SentimentScoreDailyTrendItem> = s.lazySchema(() =>
  s.of<SentimentScoreDailyTrendItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
