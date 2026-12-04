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
import {
  companyNameTrendingStockSchema,
  type CompanyNameTrendingStock,
} from "./unions/company-name-trending-stock.js";
import { dailyTrendInternalSchema, dailyTrendSchema, type DailyTrend } from "./unions/daily-trend.js";
import { mentionsSchema, type Mentions } from "./unions/mentions.js";
import { negativeCountSchema, type NegativeCount } from "./unions/negative-count.js";
import { neutralCountSchema, type NeutralCount } from "./unions/neutral-count.js";
import { periodDaysSchema, type PeriodDays } from "./unions/period-days.js";
import { positiveCountSchema, type PositiveCount } from "./unions/positive-count.js";
import {
  sentimentScoreStockSentimentInternalSchema,
  sentimentScoreStockSentimentSchema,
  type SentimentScoreStockSentiment,
} from "./unions/sentiment-score-stock-sentiment.js";
import { subredditCountSchema, type SubredditCount } from "./unions/subreddit-count.js";
import {
  topMentionsAdanosMarketSentimentApiDocumentationRedditStocksApiInternalSchema,
  topMentionsAdanosMarketSentimentApiDocumentationRedditStocksApiSchema,
  type TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi,
} from "./unions/top-mentions-adanos-market-sentiment-api-documentation-reddit-stocks-api.js";
import {
  topSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApiInternalSchema,
  topSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApiSchema,
  type TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi,
} from "./unions/top-subreddits-adanos-market-sentiment-api-documentation-reddit-stocks-api.js";
import { totalUpvotesSchema, type TotalUpvotes } from "./unions/total-upvotes.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";
import { uniquePostsSchema, type UniquePosts } from "./unions/unique-posts.js";

/** Detailed sentiment analysis for a specific stock ticker. */
export type StockSentiment = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name (null if unknown) */
  companyName?: CompanyNameTrendingStock;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   */
  found: boolean;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore?: BuzzScoreCompareStockItem;
  /**
   * Total attributed mentions in the selected period, including inherited thread-context mentions
   */
  mentions?: Mentions;
  /** Average sentiment score (-1 bearish to +1 bullish) */
  sentimentScore?: SentimentScoreStockSentiment;
  /**
   * Deprecated. Prefer bullish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  positiveCount?: PositiveCount;
  /**
   * Deprecated. Prefer bearish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  negativeCount?: NegativeCount;
  /**
   * Deprecated. Prefer bullish_pct, bearish_pct and mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  neutralCount?: NeutralCount;
  /** Total upvotes across attributed mentions */
  totalUpvotes?: TotalUpvotes;
  /** Number of unique posts */
  uniquePosts?: UniquePosts;
  /** Number of subreddits with mentions */
  subredditCount?: SubredditCount;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: TrendNewsSearchSummary;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPctCompareStockItem;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPctCompareStockItem;
  /** Analysis period in days */
  periodDays?: PeriodDays;
  /** Top subreddits by attributed mention count */
  topSubreddits?: TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi;
  /** Daily attributed mention breakdown for the selected period, with sentiment and buzz_score */
  dailyTrend?: DailyTrend;
  /** Top explicit mentions from the selected period, ranked by upvotes */
  topMentions?: TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const stockSentimentProperties: s.Shape<StockSentiment> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameTrendingStockSchema)),
  found: s.boolean(),
  buzzScore: s.optional(s.lazy(() => buzzScoreCompareStockItemInternalSchema)),
  mentions: s.optional(s.lazy(() => mentionsSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreStockSentimentInternalSchema)),
  positiveCount: s.optional(s.lazy(() => positiveCountSchema)),
  negativeCount: s.optional(s.lazy(() => negativeCountSchema)),
  neutralCount: s.optional(s.lazy(() => neutralCountSchema)),
  totalUpvotes: s.optional(s.lazy(() => totalUpvotesSchema)),
  uniquePosts: s.optional(s.lazy(() => uniquePostsSchema)),
  subredditCount: s.optional(s.lazy(() => subredditCountSchema)),
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctCompareStockItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctCompareStockItemInternalSchema)),
  periodDays: s.optional(s.lazy(() => periodDaysSchema)),
  topSubreddits: s.optional(
    s.lazy(() => topSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApiInternalSchema),
  ),
  dailyTrend: s.optional(s.lazy(() => dailyTrendInternalSchema)),
  topMentions: s.optional(
    s.lazy(() => topMentionsAdanosMarketSentimentApiDocumentationRedditStocksApiInternalSchema),
  ),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    totalUpvotes: "total_upvotes",
    uniquePosts: "unique_posts",
    subredditCount: "subreddit_count",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    periodDays: "period_days",
    topSubreddits: "top_subreddits",
    dailyTrend: "daily_trend",
    topMentions: "top_mentions",
  },
};

export const stockSentimentInternalSchema: Schema<StockSentiment> = s.object<StockSentiment>(
  stockSentimentProperties,
  { additionalProperties: s.json() },
);

export const stockSentimentSchema: Schema<StockSentiment> = s.lazySchema(() =>
  s.object<StockSentiment>(
    {
      ...stockSentimentProperties,
      buzzScore: s.optional(s.lazy(() => buzzScoreCompareStockItemSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreStockSentimentSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctCompareStockItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctCompareStockItemSchema)),
      topSubreddits: s.optional(
        s.lazy(() => topSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApiSchema),
      ),
      dailyTrend: s.optional(s.lazy(() => dailyTrendSchema)),
      topMentions: s.optional(
        s.lazy(() => topMentionsAdanosMarketSentimentApiDocumentationRedditStocksApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
