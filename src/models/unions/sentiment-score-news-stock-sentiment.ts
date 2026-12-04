import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score (-1 bearish to +1 bullish) */
export type SentimentScoreNewsStockSentiment = number;

export const sentimentScoreNewsStockSentimentInternalSchema: Schema<SentimentScoreNewsStockSentiment> =
  s.of<SentimentScoreNewsStockSentiment>(s.union([s.float64()]));

export const sentimentScoreNewsStockSentimentSchema: Schema<SentimentScoreNewsStockSentiment> = s.lazySchema(
  () => s.of<SentimentScoreNewsStockSentiment>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
