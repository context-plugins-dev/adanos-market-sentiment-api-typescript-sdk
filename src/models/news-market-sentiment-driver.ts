import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore3InternalSchema, buzzScore3Schema, type BuzzScore3 } from "./unions/buzz-score3.js";
import {
  sentimentScore3InternalSchema,
  sentimentScore3Schema,
  type SentimentScore3,
} from "./unions/sentiment-score3.js";

/** Top asset contributing to the service-level News market sentiment. */
export type NewsMarketSentimentDriver = {
  /** Stock ticker symbol */
  ticker: string;
  /** News mentions in the selected period */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScore3;
  /** Average news sentiment score for this asset */
  sentimentScore?: SentimentScore3;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsMarketSentimentDriverProperties: s.Shape<NewsMarketSentimentDriver> = {
  ticker: s.string(),
  mentions: s.int(),
  buzzScore: buzzScore3InternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScore3InternalSchema)),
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
      buzzScore: buzzScore3Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore3Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
