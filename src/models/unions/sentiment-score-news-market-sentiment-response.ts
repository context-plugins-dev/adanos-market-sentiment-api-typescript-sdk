import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide average news sentiment score */
export type SentimentScoreNewsMarketSentimentResponse = number;

export const sentimentScoreNewsMarketSentimentResponseInternalSchema: Schema<SentimentScoreNewsMarketSentimentResponse> =
  s.of<SentimentScoreNewsMarketSentimentResponse>(s.union([s.float64()]));

export const sentimentScoreNewsMarketSentimentResponseSchema: Schema<SentimentScoreNewsMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<SentimentScoreNewsMarketSentimentResponse>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
