import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this asset */
export type SentimentScoreCryptoMarketSentimentDriver = number;

export const sentimentScoreCryptoMarketSentimentDriverInternalSchema: Schema<SentimentScoreCryptoMarketSentimentDriver> =
  s.of<SentimentScoreCryptoMarketSentimentDriver>(s.union([s.float64()]));

export const sentimentScoreCryptoMarketSentimentDriverSchema: Schema<SentimentScoreCryptoMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoMarketSentimentDriver>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
