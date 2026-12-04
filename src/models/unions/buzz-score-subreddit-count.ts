import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Contributor-level buzz score for this subreddit in the selected period */
export type BuzzScoreSubredditCount = number;

export const buzzScoreSubredditCountInternalSchema: Schema<BuzzScoreSubredditCount> =
  s.of<BuzzScoreSubredditCount>(s.union([s.float64()]));

export const buzzScoreSubredditCountSchema: Schema<BuzzScoreSubredditCount> = s.lazySchema(() =>
  s.of<BuzzScoreSubredditCount>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
