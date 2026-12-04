import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreCryptoSubredditCountInternalSchema,
  buzzScoreCryptoSubredditCountSchema,
  type BuzzScoreCryptoSubredditCount,
} from "./unions/buzz-score-crypto-subreddit-count.js";
import {
  sentimentScoreCryptoSubredditCountInternalSchema,
  sentimentScoreCryptoSubredditCountSchema,
  type SentimentScoreCryptoSubredditCount,
} from "./unions/sentiment-score-crypto-subreddit-count.js";

/** Subreddit contributor metrics for a crypto detail response. */
export type CryptoSubredditCount = {
  /** Subreddit name */
  subreddit: string;
  /** Attributed mentions in this subreddit */
  mentions: number;
  /** Average sentiment score for this subreddit in the selected period */
  sentimentScore?: SentimentScoreCryptoSubredditCount;
  /** Contributor-level buzz score for this subreddit in the selected period */
  buzzScore?: BuzzScoreCryptoSubredditCount;
  /**
   * Deprecated alias for mentions. Use mentions instead.
   *
   * @deprecated
   */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoSubredditCountProperties: s.Shape<CryptoSubredditCount> = {
  subreddit: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoSubredditCountInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreCryptoSubredditCountInternalSchema)),
  count: s.int(),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
  },
};

export const cryptoSubredditCountInternalSchema: Schema<CryptoSubredditCount> =
  s.object<CryptoSubredditCount>(cryptoSubredditCountProperties, { additionalProperties: s.json() });

export const cryptoSubredditCountSchema: Schema<CryptoSubredditCount> = s.lazySchema(() =>
  s.object<CryptoSubredditCount>(
    {
      ...cryptoSubredditCountProperties,
      mentions: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoSubredditCountSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreCryptoSubredditCountSchema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
