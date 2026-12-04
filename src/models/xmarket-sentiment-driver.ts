import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreXMarketSentimentDriverInternalSchema,
  buzzScoreXMarketSentimentDriverSchema,
  type BuzzScoreXMarketSentimentDriver,
} from "./unions/buzz-score-xmarket-sentiment-driver.js";
import {
  sentimentScoreXMarketSentimentDriverInternalSchema,
  sentimentScoreXMarketSentimentDriverSchema,
  type SentimentScoreXMarketSentimentDriver,
} from "./unions/sentiment-score-xmarket-sentiment-driver.js";

/** Top asset contributing to the service-level X market sentiment. */
export type XMarketSentimentDriver = {
  /** Stock ticker symbol */
  ticker: string;
  /** Tweet mentions in the selected period */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScoreXMarketSentimentDriver;
  /** Average tweet sentiment score for this asset */
  sentimentScore?: SentimentScoreXMarketSentimentDriver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xMarketSentimentDriverProperties: s.Shape<XMarketSentimentDriver> = {
  ticker: s.string(),
  mentions: s.int(),
  buzzScore: buzzScoreXMarketSentimentDriverInternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXMarketSentimentDriverInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const xMarketSentimentDriverInternalSchema: Schema<XMarketSentimentDriver> =
  s.object<XMarketSentimentDriver>(xMarketSentimentDriverProperties, { additionalProperties: s.json() });

export const xMarketSentimentDriverSchema: Schema<XMarketSentimentDriver> = s.lazySchema(() =>
  s.object<XMarketSentimentDriver>(
    {
      ...xMarketSentimentDriverProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScoreXMarketSentimentDriverSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXMarketSentimentDriverSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
