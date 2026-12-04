import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trendXTrendingStockSchema, type TrendXTrendingStock } from "./trend-xtrending-stock.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import {
  buzzScoreXTrendingStockInternalSchema,
  buzzScoreXTrendingStockSchema,
  type BuzzScoreXTrendingStock,
} from "./unions/buzz-score-xtrending-stock.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import {
  totalUpvotesXStockDetailResponseSchema,
  type TotalUpvotesXStockDetailResponse,
} from "./unions/total-upvotes-xstock-detail-response.js";
import {
  uniqueTweetsXTrendingStockSchema,
  type UniqueTweetsXTrendingStock,
} from "./unions/unique-tweets-xtrending-stock.js";

/**
 * Trending stock on X/Twitter, in the same format as the Reddit API.
 *
 * Metrics come from tweets and replies that mention the ticker. Author diversity rewards discussion
 * spread across many accounts.
 */
export type XTrendingStock = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  companyName?: CompanyName;
  /**
   * Buzz score from tweet activity. Components: mentions (20), sentiment (20), quality (10), author
   * diversity (14) and trend (-10 to +20). Asymptotic scaling caps at 100.
   */
  buzzScore: BuzzScoreXTrendingStock;
  /** Activity momentum over the current 3 UTC days vs previous 3 UTC days, not price movement. */
  trend: TrendXTrendingStock;
  /** Number of tweets mentioning the ticker */
  mentions: number;
  /** Average sentiment score from tweet analysis (-1 to +1) */
  sentimentScore?: SentimentScore;
  /** Percentage of bullish tweet mentions */
  bullishPct?: BullishPct;
  /** Percentage of bearish tweet mentions */
  bearishPct?: BearishPct;
  /** Total likes across all tweet mentions */
  totalUpvotes?: TotalUpvotesXStockDetailResponse;
  /** Number of unique tweets mentioning this ticker (distinct tweet_id) */
  uniqueTweets?: UniqueTweetsXTrendingStock;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values. For live windows, the final value is the current live buzz_score; closed historical
   * windows end at `to`.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xTrendingStockProperties: s.Shape<XTrendingStock> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScoreXTrendingStockInternalSchema,
  trend: trendXTrendingStockSchema,
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
  totalUpvotes: s.optional(s.lazy(() => totalUpvotesXStockDetailResponseSchema)),
  uniqueTweets: s.optional(s.lazy(() => uniqueTweetsXTrendingStockSchema)),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalUpvotes: "total_upvotes",
    uniqueTweets: "unique_tweets",
    trendHistory: "trend_history",
  },
};

export const xTrendingStockInternalSchema: Schema<XTrendingStock> = s.object<XTrendingStock>(
  xTrendingStockProperties,
  { additionalProperties: s.json() },
);

export const xTrendingStockSchema: Schema<XTrendingStock> = s.lazySchema(() =>
  s.object<XTrendingStock>(
    {
      ...xTrendingStockProperties,
      buzzScore: buzzScoreXTrendingStockSchema,
      mentions: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
