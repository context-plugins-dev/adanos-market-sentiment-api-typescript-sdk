import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  cryptoSubredditCountInternalSchema,
  cryptoSubredditCountSchema,
  type CryptoSubredditCount,
} from "../crypto-subreddit-count.js";

/** Top subreddits by mentions */
export type TopSubreddits = CryptoSubredditCount[];

export const topSubredditsInternalSchema: Schema<TopSubreddits> = s.of<TopSubreddits>(
  s.union([s.array(s.lazy(() => cryptoSubredditCountInternalSchema))]),
);

export const topSubredditsSchema: Schema<TopSubreddits> = s.lazySchema(() =>
  s.of<TopSubreddits>(s.union([s.array(s.lazy(() => cryptoSubredditCountSchema))])),
);
