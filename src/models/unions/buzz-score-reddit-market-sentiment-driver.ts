import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset buzz score in the selected period */
export type BuzzScoreRedditMarketSentimentDriver = number;

export const buzzScoreRedditMarketSentimentDriverInternalSchema: Schema<BuzzScoreRedditMarketSentimentDriver> =
  s.of<BuzzScoreRedditMarketSentimentDriver>(s.union([s.float64()]));

export const buzzScoreRedditMarketSentimentDriverSchema: Schema<BuzzScoreRedditMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<BuzzScoreRedditMarketSentimentDriver>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
