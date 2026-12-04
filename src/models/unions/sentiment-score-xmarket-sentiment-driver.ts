import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average tweet sentiment score for this asset */
export type SentimentScoreXMarketSentimentDriver = number;

export const sentimentScoreXMarketSentimentDriverInternalSchema: Schema<SentimentScoreXMarketSentimentDriver> =
  s.of<SentimentScoreXMarketSentimentDriver>(s.union([s.float64()]));

export const sentimentScoreXMarketSentimentDriverSchema: Schema<SentimentScoreXMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<SentimentScoreXMarketSentimentDriver>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
