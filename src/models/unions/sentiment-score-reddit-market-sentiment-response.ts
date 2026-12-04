import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide average sentiment score across all qualifying mentions in the selected period */
export type SentimentScoreRedditMarketSentimentResponse = number;

export const sentimentScoreRedditMarketSentimentResponseInternalSchema: Schema<SentimentScoreRedditMarketSentimentResponse> =
  s.of<SentimentScoreRedditMarketSentimentResponse>(s.union([s.float64()]));

export const sentimentScoreRedditMarketSentimentResponseSchema: Schema<SentimentScoreRedditMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<SentimentScoreRedditMarketSentimentResponse>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
