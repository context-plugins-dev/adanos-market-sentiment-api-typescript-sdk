import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score (-1 bearish to +1 bullish) */
export type SentimentScoreStockSentiment = number;

export const sentimentScoreStockSentimentInternalSchema: Schema<SentimentScoreStockSentiment> =
  s.of<SentimentScoreStockSentiment>(s.union([s.float64()]));

export const sentimentScoreStockSentimentSchema: Schema<SentimentScoreStockSentiment> = s.lazySchema(() =>
  s.of<SentimentScoreStockSentiment>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
