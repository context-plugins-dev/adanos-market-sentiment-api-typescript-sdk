import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore5InternalSchema, buzzScore5Schema, type BuzzScore5 } from "./unions/buzz-score5.js";
import {
  sentimentScore6InternalSchema,
  sentimentScore6Schema,
  type SentimentScore6,
} from "./unions/sentiment-score6.js";

/** Subreddit contributor metrics for a stock detail response. */
export type SubredditCountModel = {
  /** Subreddit name */
  subreddit: string;
  /** Attributed mentions in this subreddit */
  mentions: number;
  /** Average sentiment score for this subreddit in the selected period */
  sentimentScore?: SentimentScore6;
  /** Contributor-level buzz score for this subreddit in the selected period */
  buzzScore?: BuzzScore5;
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
  sentimentScore: s.optional(s.lazy(() => sentimentScore6InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore5InternalSchema)),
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
      sentimentScore: s.optional(s.lazy(() => sentimentScore6Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore5Schema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
