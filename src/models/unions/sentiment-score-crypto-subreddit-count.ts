import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this subreddit in the selected period */
export type SentimentScoreCryptoSubredditCount = number;

export const sentimentScoreCryptoSubredditCountInternalSchema: Schema<SentimentScoreCryptoSubredditCount> =
  s.of<SentimentScoreCryptoSubredditCount>(s.union([s.float64()]));

export const sentimentScoreCryptoSubredditCountSchema: Schema<SentimentScoreCryptoSubredditCount> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoSubredditCount>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
