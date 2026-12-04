import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide weighted orderbook-aware implied sentiment score */
export type SentimentScorePolymarketMarketSentimentResponse = number;

export const sentimentScorePolymarketMarketSentimentResponseInternalSchema: Schema<SentimentScorePolymarketMarketSentimentResponse> =
  s.of<SentimentScorePolymarketMarketSentimentResponse>(s.union([s.float64()]));

export const sentimentScorePolymarketMarketSentimentResponseSchema: Schema<SentimentScorePolymarketMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketMarketSentimentResponse>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
