import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide average sentiment score across the selected period */
export type SentimentScoreCryptoMarketSentimentResponse = number;

export const sentimentScoreCryptoMarketSentimentResponseInternalSchema: Schema<SentimentScoreCryptoMarketSentimentResponse> =
  s.of<SentimentScoreCryptoMarketSentimentResponse>(s.union([s.float64()]));

export const sentimentScoreCryptoMarketSentimentResponseSchema: Schema<SentimentScoreCryptoMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoMarketSentimentResponse>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
