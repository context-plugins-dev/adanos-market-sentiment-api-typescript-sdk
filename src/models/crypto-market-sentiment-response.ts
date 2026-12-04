import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cryptoMarketSentimentDriverInternalSchema,
  cryptoMarketSentimentDriverSchema,
  type CryptoMarketSentimentDriver,
} from "./crypto-market-sentiment-driver.js";
import {
  buzzScoreCryptoMarketSentimentResponseInternalSchema,
  buzzScoreCryptoMarketSentimentResponseSchema,
  type BuzzScoreCryptoMarketSentimentResponse,
} from "./unions/buzz-score-crypto-market-sentiment-response.js";
import {
  sentimentScoreCryptoMarketSentimentResponseInternalSchema,
  sentimentScoreCryptoMarketSentimentResponseSchema,
  type SentimentScoreCryptoMarketSentimentResponse,
} from "./unions/sentiment-score-crypto-market-sentiment-response.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Service-level Reddit Crypto market sentiment across all tracked assets. */
export type CryptoMarketSentimentResponse = {
  /**
   * Service-wide Reddit Crypto heat score relative to the trailing 90-day baseline for the selected
   * period
   */
  buzzScore: BuzzScoreCryptoMarketSentimentResponse;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: TrendNewsSearchSummary;
  /**
   * Total Reddit mentions across the selected period, including inherited thread-context mentions
   */
  mentions: number;
  /** Exact distinct Reddit post count across the selected UTC period */
  uniquePosts: number;
  /** Distinct subreddits contributing in the selected period */
  subredditCount: number;
  /** Total upvotes across attributed mentions in the selected period */
  totalUpvotes: number;
  /** Number of crypto symbols with activity in the selected period */
  activeTickers: number;
  /** Service-wide average sentiment score across the selected period */
  sentimentScore?: SentimentScoreCryptoMarketSentimentResponse;
  /**
   * Deprecated. Prefer bullish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  positiveCount: number;
  /**
   * Deprecated. Prefer bearish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  negativeCount: number;
  /**
   * Deprecated. Prefer bullish_pct, bearish_pct and mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  neutralCount: number;
  /** Bullish mention percentage */
  bullishPct: number;
  /** Bearish mention percentage */
  bearishPct: number;
  /**
   * Daily service-wide Reddit Crypto heat scores (oldest→newest), each calibrated relative to the
   * trailing 90-day baseline. Length = max(requested_days, 7) for successful requests; windows
   * before platform availability return HTTP 422.
   */
  trendHistory?: number[];
  /**
   * Top 5 tokens of the selected period by buzz_score. mentions and sentiment_score cover every day
   * of the period.
   */
  drivers?: CryptoMarketSentimentDriver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoMarketSentimentResponseProperties: s.Shape<CryptoMarketSentimentResponse> = {
  buzzScore: buzzScoreCryptoMarketSentimentResponseInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  totalUpvotes: s.int(),
  activeTickers: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoMarketSentimentResponseInternalSchema)),
  positiveCount: s.int(),
  negativeCount: s.int(),
  neutralCount: s.int(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  drivers: s.optional(s.array(s.lazy(() => cryptoMarketSentimentDriverInternalSchema))),
  _keysMap: {
    buzzScore: "buzz_score",
    uniquePosts: "unique_posts",
    subredditCount: "subreddit_count",
    totalUpvotes: "total_upvotes",
    activeTickers: "active_tickers",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    trendHistory: "trend_history",
  },
};

export const cryptoMarketSentimentResponseInternalSchema: Schema<CryptoMarketSentimentResponse> =
  s.object<CryptoMarketSentimentResponse>(cryptoMarketSentimentResponseProperties, {
    additionalProperties: s.json(),
  });

export const cryptoMarketSentimentResponseSchema: Schema<CryptoMarketSentimentResponse> = s.lazySchema(() =>
  s.object<CryptoMarketSentimentResponse>(
    {
      ...cryptoMarketSentimentResponseProperties,
      buzzScore: buzzScoreCryptoMarketSentimentResponseSchema,
      mentions: s.int().check(s.gte(0)),
      uniquePosts: s.int().check(s.gte(0)),
      subredditCount: s.int().check(s.gte(0)),
      totalUpvotes: s.int().check(s.gte(0)),
      activeTickers: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoMarketSentimentResponseSchema)),
      positiveCount: s.int().check(s.gte(0)),
      negativeCount: s.int().check(s.gte(0)),
      neutralCount: s.int().check(s.gte(0)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      drivers: s.optional(s.array(s.lazy(() => cryptoMarketSentimentDriverSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
