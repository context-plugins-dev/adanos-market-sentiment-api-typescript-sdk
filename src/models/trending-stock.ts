import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trendVariantHzabpcSchema, type TrendVariantHzabpc } from "./trend-variant-hzabpc.js";
import {
  companyNameTrendingStockSchema,
  type CompanyNameTrendingStock,
} from "./unions/company-name-trending-stock.js";

/** Trending stock with buzz metrics from Reddit. */
export type TrendingStock = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name (null if unknown) */
  companyName?: CompanyNameTrendingStock;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore: number;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend: TrendVariantHzabpc;
  /** Total attributed mentions, including inherited thread-context mentions */
  mentions: number;
  /** Number of unique posts */
  uniquePosts: number;
  /** Number of subreddits with mentions */
  subredditCount: number;
  /** Average sentiment score (-1 bearish to +1 bullish) */
  sentimentScore: number;
  /** Percentage of bullish mentions */
  bullishPct: number;
  /** Percentage of bearish mentions */
  bearishPct: number;
  /** Total upvotes across attributed mentions */
  totalUpvotes: number;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values. Values 0-100.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trendingStockProperties: s.Shape<TrendingStock> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameTrendingStockSchema)),
  buzzScore: s.float64(),
  trend: trendVariantHzabpcSchema,
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.float64(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  totalUpvotes: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    uniquePosts: "unique_posts",
    subredditCount: "subreddit_count",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalUpvotes: "total_upvotes",
    trendHistory: "trend_history",
  },
};

export const trendingStockInternalSchema: Schema<TrendingStock> = s.object<TrendingStock>(
  trendingStockProperties,
  { additionalProperties: s.json() },
);

export const trendingStockSchema: Schema<TrendingStock> = s.lazySchema(() =>
  s.object<TrendingStock>(
    {
      ...trendingStockProperties,
      buzzScore: s.float64().check(s.gte(0), s.lte(100)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
    },
    { additionalProperties: s.json() },
  ),
);
