import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this subreddit in the selected period */
export type SentimentScoreSubredditCount = number;

export const sentimentScoreSubredditCountInternalSchema: Schema<SentimentScoreSubredditCount> =
  s.of<SentimentScoreSubredditCount>(s.union([s.float64()]));

export const sentimentScoreSubredditCountSchema: Schema<SentimentScoreSubredditCount> = s.lazySchema(() =>
  s.of<SentimentScoreSubredditCount>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
