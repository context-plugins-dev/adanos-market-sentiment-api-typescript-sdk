import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average news sentiment score for this asset */
export type SentimentScoreNewsMarketSentimentDriver = number;

export const sentimentScoreNewsMarketSentimentDriverInternalSchema: Schema<SentimentScoreNewsMarketSentimentDriver> =
  s.of<SentimentScoreNewsMarketSentimentDriver>(s.union([s.float64()]));

export const sentimentScoreNewsMarketSentimentDriverSchema: Schema<SentimentScoreNewsMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<SentimentScoreNewsMarketSentimentDriver>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
