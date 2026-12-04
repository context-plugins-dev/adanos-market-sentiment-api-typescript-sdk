import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide Reddit Crypto heat score relative to the trailing 90-day baseline for the selected
 * period
 */
export type BuzzScoreCryptoMarketSentimentResponse = number;

export const buzzScoreCryptoMarketSentimentResponseInternalSchema: Schema<BuzzScoreCryptoMarketSentimentResponse> =
  s.of<BuzzScoreCryptoMarketSentimentResponse>(s.union([s.float64()]));

export const buzzScoreCryptoMarketSentimentResponseSchema: Schema<BuzzScoreCryptoMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<BuzzScoreCryptoMarketSentimentResponse>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
