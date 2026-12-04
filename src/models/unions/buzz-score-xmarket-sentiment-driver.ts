import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset buzz score in the selected period */
export type BuzzScoreXMarketSentimentDriver = number;

export const buzzScoreXMarketSentimentDriverInternalSchema: Schema<BuzzScoreXMarketSentimentDriver> =
  s.of<BuzzScoreXMarketSentimentDriver>(s.union([s.float64()]));

export const buzzScoreXMarketSentimentDriverSchema: Schema<BuzzScoreXMarketSentimentDriver> = s.lazySchema(
  () => s.of<BuzzScoreXMarketSentimentDriver>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
