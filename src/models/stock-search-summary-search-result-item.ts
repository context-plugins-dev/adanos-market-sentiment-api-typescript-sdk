import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreStockSearchSummaryInternalSchema,
  buzzScoreStockSearchSummarySchema,
  type BuzzScoreStockSearchSummary,
} from "./unions/buzz-score-stock-search-summary.js";
import {
  sentimentScoreStockSearchSummaryInternalSchema,
  sentimentScoreStockSearchSummarySchema,
  type SentimentScoreStockSearchSummary,
} from "./unions/sentiment-score-stock-search-summary.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Last-7-days Reddit summary for this asset */
export type StockSearchSummarySearchResultItem = {
  /**
   * Attributed mentions in the last 7 UTC calendar days, including inherited thread-context
   * mentions
   */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScoreStockSearchSummary;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: TrendNewsSearchSummary;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScoreStockSearchSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const stockSearchSummarySearchResultItemProperties: s.Shape<StockSearchSummarySearchResultItem> = {
  mentions: s.int(),
  buzzScore: buzzScoreStockSearchSummaryInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreStockSearchSummaryInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const stockSearchSummarySearchResultItemInternalSchema: Schema<StockSearchSummarySearchResultItem> =
  s.object<StockSearchSummarySearchResultItem>(stockSearchSummarySearchResultItemProperties, {
    additionalProperties: s.json(),
  });

export const stockSearchSummarySearchResultItemSchema: Schema<StockSearchSummarySearchResultItem> =
  s.lazySchema(() =>
    s.object<StockSearchSummarySearchResultItem>(
      {
        ...stockSearchSummarySearchResultItemProperties,
        mentions: s.int().check(s.gte(0)),
        buzzScore: buzzScoreStockSearchSummarySchema,
        sentimentScore: s.optional(s.lazy(() => sentimentScoreStockSearchSummarySchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
