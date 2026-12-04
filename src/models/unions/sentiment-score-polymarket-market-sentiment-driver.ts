import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Implied sentiment score for this asset in the selected period */
export type SentimentScorePolymarketMarketSentimentDriver = number;

export const sentimentScorePolymarketMarketSentimentDriverInternalSchema: Schema<SentimentScorePolymarketMarketSentimentDriver> =
  s.of<SentimentScorePolymarketMarketSentimentDriver>(s.union([s.float64()]));

export const sentimentScorePolymarketMarketSentimentDriverSchema: Schema<SentimentScorePolymarketMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketMarketSentimentDriver>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
