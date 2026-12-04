import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this asset in the selected period */
export type SentimentScoreRedditMarketSentimentDriver = number;

export const sentimentScoreRedditMarketSentimentDriverInternalSchema: Schema<SentimentScoreRedditMarketSentimentDriver> =
  s.of<SentimentScoreRedditMarketSentimentDriver>(s.union([s.float64()]));

export const sentimentScoreRedditMarketSentimentDriverSchema: Schema<SentimentScoreRedditMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<SentimentScoreRedditMarketSentimentDriver>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
