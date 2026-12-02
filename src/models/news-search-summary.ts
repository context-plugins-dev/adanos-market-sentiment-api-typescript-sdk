import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import {
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";

/** Compact last-7-days summary attached to news search results. */
export type NewsSearchSummary = {
  /** News mentions in the last 7 UTC calendar days */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScore;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScore;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsSearchSummaryProperties: s.Shape<NewsSearchSummary> = {
  mentions: s.int(),
  buzzScore: buzzScoreInternalSchema,
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const newsSearchSummaryInternalSchema: Schema<NewsSearchSummary> = s.object<NewsSearchSummary>(
  newsSearchSummaryProperties,
  { additionalProperties: s.json() },
);

export const newsSearchSummarySchema: Schema<NewsSearchSummary> = s.lazySchema(() =>
  s.object<NewsSearchSummary>(
    {
      ...newsSearchSummaryProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScoreSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
