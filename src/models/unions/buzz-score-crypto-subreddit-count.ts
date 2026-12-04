import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Contributor-level buzz score for this subreddit in the selected period */
export type BuzzScoreCryptoSubredditCount = number;

export const buzzScoreCryptoSubredditCountInternalSchema: Schema<BuzzScoreCryptoSubredditCount> =
  s.of<BuzzScoreCryptoSubredditCount>(s.union([s.float64()]));

export const buzzScoreCryptoSubredditCountSchema: Schema<BuzzScoreCryptoSubredditCount> = s.lazySchema(() =>
  s.of<BuzzScoreCryptoSubredditCount>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
