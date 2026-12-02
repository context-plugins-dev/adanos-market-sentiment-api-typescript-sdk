import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore2InternalSchema, buzzScore2Schema, type BuzzScore2 } from "./unions/buzz-score2.js";
import {
  sentimentScore3InternalSchema,
  sentimentScore3Schema,
  type SentimentScore3,
} from "./unions/sentiment-score3.js";

/** Top asset contributing to the service-level Reddit market sentiment. */
export type RedditMarketSentimentDriver = {
  /** Stock ticker symbol */
  ticker: string;
  /** Attributed mentions in the selected period, including inherited thread-context mentions */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScore2;
  /** Average sentiment score for this asset in the selected period */
  sentimentScore?: SentimentScore3;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const redditMarketSentimentDriverProperties: s.Shape<RedditMarketSentimentDriver> = {
  ticker: s.string(),
  mentions: s.int(),
  buzzScore: buzzScore2InternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScore3InternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const redditMarketSentimentDriverInternalSchema: Schema<RedditMarketSentimentDriver> =
  s.object<RedditMarketSentimentDriver>(redditMarketSentimentDriverProperties, {
    additionalProperties: s.json(),
  });

export const redditMarketSentimentDriverSchema: Schema<RedditMarketSentimentDriver> = s.lazySchema(() =>
  s.object<RedditMarketSentimentDriver>(
    {
      ...redditMarketSentimentDriverProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScore2Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore3Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
