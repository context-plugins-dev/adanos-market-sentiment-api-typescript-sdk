import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreCryptoMarketSentimentDriverInternalSchema,
  buzzScoreCryptoMarketSentimentDriverSchema,
  type BuzzScoreCryptoMarketSentimentDriver,
} from "./unions/buzz-score-crypto-market-sentiment-driver.js";
import {
  sentimentScoreCryptoMarketSentimentDriverInternalSchema,
  sentimentScoreCryptoMarketSentimentDriverSchema,
  type SentimentScoreCryptoMarketSentimentDriver,
} from "./unions/sentiment-score-crypto-market-sentiment-driver.js";

/** Top asset contributing to the service-level Reddit Crypto market sentiment. */
export type CryptoMarketSentimentDriver = {
  /** Crypto symbol */
  symbol: string;
  /**
   * Attributed Reddit mentions in the selected period, including inherited thread-context mentions
   */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScoreCryptoMarketSentimentDriver;
  /** Average sentiment score for this asset */
  sentimentScore?: SentimentScoreCryptoMarketSentimentDriver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoMarketSentimentDriverProperties: s.Shape<CryptoMarketSentimentDriver> = {
  symbol: s.string(),
  mentions: s.int(),
  buzzScore: buzzScoreCryptoMarketSentimentDriverInternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoMarketSentimentDriverInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const cryptoMarketSentimentDriverInternalSchema: Schema<CryptoMarketSentimentDriver> =
  s.object<CryptoMarketSentimentDriver>(cryptoMarketSentimentDriverProperties, {
    additionalProperties: s.json(),
  });

export const cryptoMarketSentimentDriverSchema: Schema<CryptoMarketSentimentDriver> = s.lazySchema(() =>
  s.object<CryptoMarketSentimentDriver>(
    {
      ...cryptoMarketSentimentDriverProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScoreCryptoMarketSentimentDriverSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoMarketSentimentDriverSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
