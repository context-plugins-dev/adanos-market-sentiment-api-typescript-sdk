import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore4InternalSchema, buzzScore4Schema, type BuzzScore4 } from "./unions/buzz-score4.js";
import {
  sentimentScore6InternalSchema,
  sentimentScore6Schema,
  type SentimentScore6,
} from "./unions/sentiment-score6.js";

/** Top asset contributing to the service-level Reddit Crypto market sentiment. */
export type CryptoMarketSentimentDriver = {
  /** Crypto symbol */
  symbol: string;
  /**
   * Attributed Reddit mentions in the selected period, including inherited thread-context mentions
   */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScore4;
  /** Average sentiment score for this asset */
  sentimentScore?: SentimentScore6;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoMarketSentimentDriverProperties: s.Shape<CryptoMarketSentimentDriver> = {
  symbol: s.string(),
  mentions: s.int(),
  buzzScore: buzzScore4InternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScore6InternalSchema)),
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
      buzzScore: buzzScore4Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore6Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
