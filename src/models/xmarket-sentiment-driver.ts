import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore1InternalSchema, buzzScore1Schema, type BuzzScore1 } from "./unions/buzz-score1.js";
import {
  sentimentScore1InternalSchema,
  sentimentScore1Schema,
  type SentimentScore1,
} from "./unions/sentiment-score1.js";

/** Top asset contributing to the service-level X market sentiment. */
export type XMarketSentimentDriver = {
  /** Stock ticker symbol */
  ticker: string;
  /** Tweet mentions in the selected period */
  mentions: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScore1;
  /** Average tweet sentiment score for this asset */
  sentimentScore?: SentimentScore1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xMarketSentimentDriverProperties: s.Shape<XMarketSentimentDriver> = {
  ticker: s.string(),
  mentions: s.int(),
  buzzScore: buzzScore1InternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScore1InternalSchema)),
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
      buzzScore: buzzScore1Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore1Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
