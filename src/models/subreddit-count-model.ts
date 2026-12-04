import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreSubredditCountInternalSchema,
  buzzScoreSubredditCountSchema,
  type BuzzScoreSubredditCount,
} from "./unions/buzz-score-subreddit-count.js";
import {
  sentimentScoreSubredditCountInternalSchema,
  sentimentScoreSubredditCountSchema,
  type SentimentScoreSubredditCount,
} from "./unions/sentiment-score-subreddit-count.js";

/** Subreddit contributor metrics for a stock detail response. */
export type SubredditCountModel = {
  /** Subreddit name */
  subreddit: string;
  /** Attributed mentions in this subreddit */
  mentions: number;
  /** Average sentiment score for this subreddit in the selected period */
  sentimentScore?: SentimentScoreSubredditCount;
  /** Contributor-level buzz score for this subreddit in the selected period */
  buzzScore?: BuzzScoreSubredditCount;
  /**
   * Deprecated alias for mentions. Use mentions instead.
   *
   * @deprecated
   */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subredditCountModelProperties: s.Shape<SubredditCountModel> = {
  subreddit: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreSubredditCountInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreSubredditCountInternalSchema)),
  count: s.int(),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
  },
};

export const subredditCountModelInternalSchema: Schema<SubredditCountModel> = s.object<SubredditCountModel>(
  subredditCountModelProperties,
  { additionalProperties: s.json() },
);

export const subredditCountModelSchema: Schema<SubredditCountModel> = s.lazySchema(() =>
  s.object<SubredditCountModel>(
    {
      ...subredditCountModelProperties,
      mentions: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSubredditCountSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreSubredditCountSchema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
