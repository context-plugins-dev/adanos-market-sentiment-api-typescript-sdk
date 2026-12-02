import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { xTopTweetInternalSchema, xTopTweetSchema, type XTopTweet } from "../xtop-tweet.js";

/** Top tweets from the selected period, ranked by engagement (likes + retweets) */
export type TopTweets = XTopTweet[];

export const topTweetsInternalSchema: Schema<TopTweets> = s.of<TopTweets>(
  s.union([s.array(s.lazy(() => xTopTweetInternalSchema))]),
);

export const topTweetsSchema: Schema<TopTweets> = s.lazySchema(() =>
  s.of<TopTweets>(s.union([s.array(s.lazy(() => xTopTweetSchema)).check(s.maxLength(10))])),
);
