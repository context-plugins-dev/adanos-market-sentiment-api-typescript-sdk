import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreNewsMarketSentimentDriverInternalSchema,
  buzzScoreNewsMarketSentimentDriverSchema,
  type BuzzScoreNewsMarketSentimentDriver,
} from "./unions/buzz-score-news-market-sentiment-driver.js";
import {
  sentimentScoreNewsMarketSentimentDriverInternalSchema,
  sentimentScoreNewsMarketSentimentDriverSchema,
  type SentimentScoreNewsMarketSentimentDriver,
} from "./unions/sentiment-score-news-market-sentiment-driver.js";

/** Top asset contributing to the service-level News market sentiment. */
export type NewsMarketSentimentDriver = {
  /** Stock ticker symbol */
  ticker: string;
  /** News mentions in the selected period */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScoreNewsMarketSentimentDriver;
  /** Average news sentiment score for this asset */
  sentimentScore?: SentimentScoreNewsMarketSentimentDriver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsMarketSentimentDriverProperties: s.Shape<NewsMarketSentimentDriver> = {
  ticker: s.string(),
  mentions: s.int(),
  buzzScore: buzzScoreNewsMarketSentimentDriverInternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsMarketSentimentDriverInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const newsMarketSentimentDriverInternalSchema: Schema<NewsMarketSentimentDriver> =
  s.object<NewsMarketSentimentDriver>(newsMarketSentimentDriverProperties, {
    additionalProperties: s.json(),
  });

export const newsMarketSentimentDriverSchema: Schema<NewsMarketSentimentDriver> = s.lazySchema(() =>
  s.object<NewsMarketSentimentDriver>(
    {
      ...newsMarketSentimentDriverProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScoreNewsMarketSentimentDriverSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsMarketSentimentDriverSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
