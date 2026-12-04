import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset buzz score in the selected period */
export type BuzzScoreCryptoMarketSentimentDriver = number;

export const buzzScoreCryptoMarketSentimentDriverInternalSchema: Schema<BuzzScoreCryptoMarketSentimentDriver> =
  s.of<BuzzScoreCryptoMarketSentimentDriver>(s.union([s.float64()]));

export const buzzScoreCryptoMarketSentimentDriverSchema: Schema<BuzzScoreCryptoMarketSentimentDriver> =
  s.lazySchema(() =>
    s.of<BuzzScoreCryptoMarketSentimentDriver>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
