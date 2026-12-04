import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Last-7-days news summary for this asset */
export type NewsSearchSummaryNewsSearchResultItem = {
  /** News mentions in the last 7 UTC calendar days */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScore;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: TrendNewsSearchSummary;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScore;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsSearchSummaryNewsSearchResultItemProperties: s.Shape<NewsSearchSummaryNewsSearchResultItem> = {
  mentions: s.int(),
  buzzScore: buzzScoreInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const newsSearchSummaryNewsSearchResultItemInternalSchema: Schema<NewsSearchSummaryNewsSearchResultItem> =
  s.object<NewsSearchSummaryNewsSearchResultItem>(newsSearchSummaryNewsSearchResultItemProperties, {
    additionalProperties: s.json(),
  });

export const newsSearchSummaryNewsSearchResultItemSchema: Schema<NewsSearchSummaryNewsSearchResultItem> =
  s.lazySchema(() =>
    s.object<NewsSearchSummaryNewsSearchResultItem>(
      {
        ...newsSearchSummaryNewsSearchResultItemProperties,
        mentions: s.int().check(s.gte(0)),
        buzzScore: buzzScoreSchema,
        sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
