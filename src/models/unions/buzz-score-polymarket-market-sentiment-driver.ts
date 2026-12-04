import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset buzz score in the selected period */
export type BuzzScorePolymarketMarketSentimentDriver = number;

export const buzzScorePolymarketMarketSentimentDriverInternalSchema: Schema<BuzzScorePolymarketMarketSentimentDriver> =
  s.of<BuzzScorePolymarketMarketSentimentDriver>(s.union([s.float64()]));

export const buzzScorePolymarketMarketSentimentDriverSchema: Schema<BuzzScorePolymarketMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<BuzzScorePolymarketMarketSentimentDriver>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
