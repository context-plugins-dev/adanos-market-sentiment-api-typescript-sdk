import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset buzz score in the selected period */
export type BuzzScoreNewsMarketSentimentDriver = number;

export const buzzScoreNewsMarketSentimentDriverInternalSchema: Schema<BuzzScoreNewsMarketSentimentDriver> =
  s.of<BuzzScoreNewsMarketSentimentDriver>(s.union([s.float64()]));

export const buzzScoreNewsMarketSentimentDriverSchema: Schema<BuzzScoreNewsMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<BuzzScoreNewsMarketSentimentDriver>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
