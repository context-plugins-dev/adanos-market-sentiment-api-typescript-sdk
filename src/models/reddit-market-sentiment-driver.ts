import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreRedditMarketSentimentDriverInternalSchema,
  buzzScoreRedditMarketSentimentDriverSchema,
  type BuzzScoreRedditMarketSentimentDriver,
} from "./unions/buzz-score-reddit-market-sentiment-driver.js";
import {
  sentimentScoreRedditMarketSentimentDriverInternalSchema,
  sentimentScoreRedditMarketSentimentDriverSchema,
  type SentimentScoreRedditMarketSentimentDriver,
} from "./unions/sentiment-score-reddit-market-sentiment-driver.js";

/** Top asset contributing to the service-level Reddit market sentiment. */
export type RedditMarketSentimentDriver = {
  /** Stock ticker symbol */
  ticker: string;
  /** Attributed mentions in the selected period, including inherited thread-context mentions */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScoreRedditMarketSentimentDriver;
  /** Average sentiment score for this asset in the selected period */
  sentimentScore?: SentimentScoreRedditMarketSentimentDriver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const redditMarketSentimentDriverProperties: s.Shape<RedditMarketSentimentDriver> = {
  ticker: s.string(),
  mentions: s.int(),
  buzzScore: buzzScoreRedditMarketSentimentDriverInternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScoreRedditMarketSentimentDriverInternalSchema)),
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
      buzzScore: buzzScoreRedditMarketSentimentDriverSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreRedditMarketSentimentDriverSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
