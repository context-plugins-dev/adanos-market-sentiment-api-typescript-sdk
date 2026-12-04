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

/** Compact last-7-days summary attached to X search results. */
export type XSearchSummary = {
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

const xSearchSummaryProperties: s.Shape<XSearchSummary> = {
  mentions: s.int(),
  buzzScore: buzzScoreXSearchSummaryInternalSchema,
  trend: s.optional(s.lazy(() => trendXStockDetailResponseSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXSearchSummaryInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const xSearchSummaryInternalSchema: Schema<XSearchSummary> = s.object<XSearchSummary>(
  xSearchSummaryProperties,
  { additionalProperties: s.json() },
);

export const xSearchSummarySchema: Schema<XSearchSummary> = s.lazySchema(() =>
  s.object<XSearchSummary>(
    {
      ...xSearchSummaryProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScoreXSearchSummarySchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXSearchSummarySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
