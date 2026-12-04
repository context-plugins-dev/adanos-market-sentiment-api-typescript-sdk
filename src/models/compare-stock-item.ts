import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctCompareStockItemInternalSchema,
  bearishPctCompareStockItemSchema,
  type BearishPctCompareStockItem,
} from "./unions/bearish-pct-compare-stock-item.js";
import {
  bullishPctCompareStockItemInternalSchema,
  bullishPctCompareStockItemSchema,
  type BullishPctCompareStockItem,
} from "./unions/bullish-pct-compare-stock-item.js";
import {
  buzzScoreCompareStockItemInternalSchema,
  buzzScoreCompareStockItemSchema,
  type BuzzScoreCompareStockItem,
} from "./unions/buzz-score-compare-stock-item.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScoreCompareStockItemInternalSchema,
  sentimentScoreCompareStockItemSchema,
  type SentimentScoreCompareStockItem,
} from "./unions/sentiment-score-compare-stock-item.js";
import {
  trendCompareStockItemSchema,
  type TrendCompareStockItem,
} from "./unions/trend-compare-stock-item.js";

/** Individual stock in comparison. */
export type CompareStockItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  companyName?: CompanyName;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore: BuzzScoreCompareStockItem;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today). Null when no qualifying Reddit data exists.
   */
  trend?: TrendCompareStockItem;
  /** Total attributed mentions in period, including inherited thread-context mentions */
  mentions: number;
  /** Number of unique posts in period */
  uniquePosts: number;
  /** Number of subreddits with mentions in period */
  subredditCount: number;
  /** Average sentiment (-1 to +1, null if no mentions) */
  sentimentScore?: SentimentScoreCompareStockItem;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPctCompareStockItem;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPctCompareStockItem;
  /** Total upvotes from attributed mentions */
  totalUpvotes: number;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Empty when no qualifying data exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const compareStockItemProperties: s.Shape<CompareStockItem> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScoreCompareStockItemInternalSchema,
  trend: s.optional(s.lazy(() => trendCompareStockItemSchema)),
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCompareStockItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctCompareStockItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctCompareStockItemInternalSchema)),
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

export const compareStockItemInternalSchema: Schema<CompareStockItem> = s.object<CompareStockItem>(
  compareStockItemProperties,
  { additionalProperties: s.json() },
);

export const compareStockItemSchema: Schema<CompareStockItem> = s.lazySchema(() =>
  s.object<CompareStockItem>(
    {
      ...compareStockItemProperties,
      buzzScore: buzzScoreCompareStockItemSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCompareStockItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctCompareStockItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctCompareStockItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
