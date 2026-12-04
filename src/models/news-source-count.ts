import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreNewsSourceCountInternalSchema,
  buzzScoreNewsSourceCountSchema,
  type BuzzScoreNewsSourceCount,
} from "./unions/buzz-score-news-source-count.js";
import {
  sentimentScoreNewsSourceCountInternalSchema,
  sentimentScoreNewsSourceCountSchema,
  type SentimentScoreNewsSourceCount,
} from "./unions/sentiment-score-news-source-count.js";

/** News source contributor metrics for a stock detail response. */
export type NewsSourceCount = {
  /** News source identifier */
  source: string;
  /** Mentions from this source */
  mentions: number;
  /** Average sentiment score for this source in the selected period */
  sentimentScore?: SentimentScoreNewsSourceCount;
  /** Contributor-level buzz score for this source in the selected period */
  buzzScore?: BuzzScoreNewsSourceCount;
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
  sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsSourceCountInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreNewsSourceCountInternalSchema)),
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
      sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsSourceCountSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreNewsSourceCountSchema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
