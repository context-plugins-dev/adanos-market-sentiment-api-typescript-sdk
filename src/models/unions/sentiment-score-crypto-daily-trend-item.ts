import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for the day */
export type SentimentScoreCryptoDailyTrendItem = number;

export const sentimentScoreCryptoDailyTrendItemInternalSchema: Schema<SentimentScoreCryptoDailyTrendItem> =
  s.of<SentimentScoreCryptoDailyTrendItem>(s.union([s.float64()]));

export const sentimentScoreCryptoDailyTrendItemSchema: Schema<SentimentScoreCryptoDailyTrendItem> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoDailyTrendItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
