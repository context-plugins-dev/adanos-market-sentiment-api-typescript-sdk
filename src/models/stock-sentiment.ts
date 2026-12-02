import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct1InternalSchema, bearishPct1Schema, type BearishPct1 } from "./unions/bearish-pct1.js";
import { bullishPct1InternalSchema, bullishPct1Schema, type BullishPct1 } from "./unions/bullish-pct1.js";
import { buzzScore3InternalSchema, buzzScore3Schema, type BuzzScore3 } from "./unions/buzz-score3.js";
import { companyName1Schema, type CompanyName1 } from "./unions/company-name1.js";
import { dailyTrendInternalSchema, dailyTrendSchema, type DailyTrend } from "./unions/daily-trend.js";
import { mentionsSchema, type Mentions } from "./unions/mentions.js";
import { negativeCountSchema, type NegativeCount } from "./unions/negative-count.js";
import { neutralCountSchema, type NeutralCount } from "./unions/neutral-count.js";
import { periodDaysSchema, type PeriodDays } from "./unions/period-days.js";
import { positiveCountSchema, type PositiveCount } from "./unions/positive-count.js";
import {
  sentimentScore7InternalSchema,
  sentimentScore7Schema,
  type SentimentScore7,
} from "./unions/sentiment-score7.js";
import { subredditCount1Schema, type SubredditCount1 } from "./unions/subreddit-count1.js";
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
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";
import { uniquePostsSchema, type UniquePosts } from "./unions/unique-posts.js";

/** Detailed sentiment analysis for a specific stock ticker. */
export type StockSentiment = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name (null if unknown) */
  companyName?: CompanyName1;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   */
  found: boolean;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore?: BuzzScore3;
  /**
   * Total attributed mentions in the selected period, including inherited thread-context mentions
   */
  mentions?: Mentions;
  /** Average sentiment score (-1 bearish to +1 bullish) */
  sentimentScore?: SentimentScore7;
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
  subredditCount?: SubredditCount1;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPct1;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPct1;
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
  companyName: s.optional(s.lazy(() => companyName1Schema)),
  found: s.boolean(),
  buzzScore: s.optional(s.lazy(() => buzzScore3InternalSchema)),
  mentions: s.optional(s.lazy(() => mentionsSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore7InternalSchema)),
  positiveCount: s.optional(s.lazy(() => positiveCountSchema)),
  negativeCount: s.optional(s.lazy(() => negativeCountSchema)),
  neutralCount: s.optional(s.lazy(() => neutralCountSchema)),
  totalUpvotes: s.optional(s.lazy(() => totalUpvotesSchema)),
  uniquePosts: s.optional(s.lazy(() => uniquePostsSchema)),
  subredditCount: s.optional(s.lazy(() => subredditCount1Schema)),
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct1InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct1InternalSchema)),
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
      buzzScore: s.optional(s.lazy(() => buzzScore3Schema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScore7Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct1Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct1Schema)),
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
