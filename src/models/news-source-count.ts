import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore2InternalSchema, buzzScore2Schema, type BuzzScore2 } from "./unions/buzz-score2.js";
import {
  sentimentScore2InternalSchema,
  sentimentScore2Schema,
  type SentimentScore2,
} from "./unions/sentiment-score2.js";

/** News source contributor metrics for a stock detail response. */
export type NewsSourceCount = {
  /** News source identifier */
  source: string;
  /** Mentions from this source */
  mentions: number;
  /** Average sentiment score for this source in the selected period */
  sentimentScore?: SentimentScore2;
  /** Contributor-level buzz score for this source in the selected period */
  buzzScore?: BuzzScore2;
  /**
   * Deprecated alias for mentions. Use mentions instead.
   *
   * @deprecated
   */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsSourceCountProperties: s.Shape<NewsSourceCount> = {
  source: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore2InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore2InternalSchema)),
  count: s.int(),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
  },
};

export const newsSourceCountInternalSchema: Schema<NewsSourceCount> = s.object<NewsSourceCount>(
  newsSourceCountProperties,
  { additionalProperties: s.json() },
);

export const newsSourceCountSchema: Schema<NewsSourceCount> = s.lazySchema(() =>
  s.object<NewsSourceCount>(
    {
      ...newsSourceCountProperties,
      mentions: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScore2Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore2Schema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
