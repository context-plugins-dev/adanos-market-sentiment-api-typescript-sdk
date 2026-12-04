import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide average tweet sentiment score */
export type SentimentScoreXMarketSentimentResponse = number;

export const sentimentScoreXMarketSentimentResponseInternalSchema: Schema<SentimentScoreXMarketSentimentResponse> =
  s.of<SentimentScoreXMarketSentimentResponse>(s.union([s.float64()]));

export const sentimentScoreXMarketSentimentResponseSchema: Schema<SentimentScoreXMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<SentimentScoreXMarketSentimentResponse>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
