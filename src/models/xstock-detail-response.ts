import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import {
  buzzScoreXStockDetailResponseInternalSchema,
  buzzScoreXStockDetailResponseSchema,
  type BuzzScoreXStockDetailResponse,
} from "./unions/buzz-score-xstock-detail-response.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  dailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocksInternalSchema,
  dailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocksSchema,
  type DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks,
} from "./unions/daily-trend-adanos-market-sentiment-api-documentation-xtwitter-stocks.js";
import { mentionsSchema, type Mentions } from "./unions/mentions.js";
import { negativeCountSchema, type NegativeCount } from "./unions/negative-count.js";
import { neutralCountSchema, type NeutralCount } from "./unions/neutral-count.js";
import { periodDaysSchema, type PeriodDays } from "./unions/period-days.js";
import { positiveCountSchema, type PositiveCount } from "./unions/positive-count.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import { topAuthorsInternalSchema, topAuthorsSchema, type TopAuthors } from "./unions/top-authors.js";
import { topTweetsInternalSchema, topTweetsSchema, type TopTweets } from "./unions/top-tweets.js";
import {
  totalUpvotesXStockDetailResponseSchema,
  type TotalUpvotesXStockDetailResponse,
} from "./unions/total-upvotes-xstock-detail-response.js";
import {
  trendXStockDetailResponseSchema,
  type TrendXStockDetailResponse,
} from "./unions/trend-xstock-detail-response.js";
import { uniqueTweetsSchema, type UniqueTweets } from "./unions/unique-tweets.js";

/** Detailed X/Twitter data for a single stock, in the same format as the Reddit API. */
export type XStockDetailResponse = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  companyName?: CompanyName;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   *
   * @default true
   */
  found?: boolean;
  /** Buzz score (0-100) from tweet activity, including author diversity (null if not found) */
  buzzScore?: BuzzScoreXStockDetailResponse;
  /** Total tweet mentions within the selected period */
  mentions?: Mentions;
  /** Average sentiment score from tweet analysis (-1 to +1) */
  sentimentScore?: SentimentScore;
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
  /** Total likes across all tweet mentions */
  totalUpvotes?: TotalUpvotesXStockDetailResponse;
  /** Number of unique tweets (distinct tweet_id) */
  uniqueTweets?: UniqueTweets;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and
   * author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: TrendXStockDetailResponse;
  /** Percentage of bullish tweet mentions */
  bullishPct?: BullishPct;
  /** Percentage of bearish tweet mentions */
  bearishPct?: BearishPct;
  /** Analysis period in days */
  periodDays?: PeriodDays;
  /** Daily mention breakdown for the selected period */
  dailyTrend?: DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks;
  /** Top tweets from the selected period, ranked by engagement (likes + retweets) */
  topTweets?: TopTweets;
  /**
   * Top X authors in the selected period with mentions, sentiment_score, buzz_score and deprecated
   * count alias
   */
  topAuthors?: TopAuthors;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xStockDetailResponseProperties: s.Shape<XStockDetailResponse> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  found: s.defaulted(s.boolean(), true),
  buzzScore: s.optional(s.lazy(() => buzzScoreXStockDetailResponseInternalSchema)),
  mentions: s.optional(s.lazy(() => mentionsSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  positiveCount: s.optional(s.lazy(() => positiveCountSchema)),
  negativeCount: s.optional(s.lazy(() => negativeCountSchema)),
  neutralCount: s.optional(s.lazy(() => neutralCountSchema)),
  totalUpvotes: s.optional(s.lazy(() => totalUpvotesXStockDetailResponseSchema)),
  uniqueTweets: s.optional(s.lazy(() => uniqueTweetsSchema)),
  trend: s.optional(s.lazy(() => trendXStockDetailResponseSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
  periodDays: s.optional(s.lazy(() => periodDaysSchema)),
  dailyTrend: s.optional(
    s.lazy(() => dailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocksInternalSchema),
  ),
  topTweets: s.optional(s.lazy(() => topTweetsInternalSchema)),
  topAuthors: s.optional(s.lazy(() => topAuthorsInternalSchema)),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    totalUpvotes: "total_upvotes",
    uniqueTweets: "unique_tweets",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    periodDays: "period_days",
    dailyTrend: "daily_trend",
    topTweets: "top_tweets",
    topAuthors: "top_authors",
  },
};

export const xStockDetailResponseInternalSchema: Schema<XStockDetailResponse> =
  s.object<XStockDetailResponse>(xStockDetailResponseProperties, { additionalProperties: s.json() });

export const xStockDetailResponseSchema: Schema<XStockDetailResponse> = s.lazySchema(() =>
  s.object<XStockDetailResponse>(
    {
      ...xStockDetailResponseProperties,
      buzzScore: s.optional(s.lazy(() => buzzScoreXStockDetailResponseSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
      dailyTrend: s.optional(
        s.lazy(() => dailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocksSchema),
      ),
      topTweets: s.optional(s.lazy(() => topTweetsSchema)),
      topAuthors: s.optional(s.lazy(() => topAuthorsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
