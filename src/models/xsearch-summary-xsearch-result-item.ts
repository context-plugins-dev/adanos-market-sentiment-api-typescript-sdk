import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreXSearchSummaryInternalSchema,
  buzzScoreXSearchSummarySchema,
  type BuzzScoreXSearchSummary,
} from "./unions/buzz-score-xsearch-summary.js";
import {
  sentimentScoreXSearchSummaryInternalSchema,
  sentimentScoreXSearchSummarySchema,
  type SentimentScoreXSearchSummary,
} from "./unions/sentiment-score-xsearch-summary.js";
import {
  trendXStockDetailResponseSchema,
  type TrendXStockDetailResponse,
} from "./unions/trend-xstock-detail-response.js";

/** Last-7-days X summary for this asset */
export type XSearchSummaryXSearchResultItem = {
  /** Tweet mentions in the last 7 UTC calendar days */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScoreXSearchSummary;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and
   * author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: TrendXStockDetailResponse;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScoreXSearchSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xSearchSummaryXSearchResultItemProperties: s.Shape<XSearchSummaryXSearchResultItem> = {
  mentions: s.int(),
  buzzScore: buzzScoreXSearchSummaryInternalSchema,
  trend: s.optional(s.lazy(() => trendXStockDetailResponseSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXSearchSummaryInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const xSearchSummaryXSearchResultItemInternalSchema: Schema<XSearchSummaryXSearchResultItem> =
  s.object<XSearchSummaryXSearchResultItem>(xSearchSummaryXSearchResultItemProperties, {
    additionalProperties: s.json(),
  });

export const xSearchSummaryXSearchResultItemSchema: Schema<XSearchSummaryXSearchResultItem> = s.lazySchema(
  () =>
    s.object<XSearchSummaryXSearchResultItem>(
      {
        ...xSearchSummaryXSearchResultItemProperties,
        mentions: s.int().check(s.gte(0)),
        buzzScore: buzzScoreXSearchSummarySchema,
        sentimentScore: s.optional(s.lazy(() => sentimentScoreXSearchSummarySchema)),
      },
      { additionalProperties: s.json() },
    ),
);
