import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redditMarketSentimentDriverInternalSchema,
  redditMarketSentimentDriverSchema,
  type RedditMarketSentimentDriver,
} from "./reddit-market-sentiment-driver.js";
import {
  buzzScoreRedditMarketSentimentResponseInternalSchema,
  buzzScoreRedditMarketSentimentResponseSchema,
  type BuzzScoreRedditMarketSentimentResponse,
} from "./unions/buzz-score-reddit-market-sentiment-response.js";
import {
  sentimentScoreRedditMarketSentimentResponseInternalSchema,
  sentimentScoreRedditMarketSentimentResponseSchema,
  type SentimentScoreRedditMarketSentimentResponse,
} from "./unions/sentiment-score-reddit-market-sentiment-response.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Service-level Reddit market sentiment across all tracked stocks. */
export type RedditMarketSentimentResponse = {
  /**
   * Service-wide Reddit heat score relative to the service's trailing 90-day baseline. Around 50 =
   * normal activity, higher values = hotter-than-usual service activity.
   */
  buzzScore: BuzzScoreRedditMarketSentimentResponse;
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
  /** Number of tickers with qualifying attributed Reddit activity in the selected period */
  activeTickers: number;
  /** Service-wide average sentiment score across all qualifying mentions in the selected period */
  sentimentScore?: SentimentScoreRedditMarketSentimentResponse;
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
   * Daily service-wide buzz scores (oldest→newest) using the same relative baseline calibration.
   * Length = max(requested_days, 7) for successful requests; windows before platform availability
   * return HTTP 422.
   */
  trendHistory?: number[];
  /**
   * Top 5 stocks of the selected period by buzz_score. mentions and sentiment_score cover every day
   * of the period.
   */
  drivers?: RedditMarketSentimentDriver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const redditMarketSentimentResponseProperties: s.Shape<RedditMarketSentimentResponse> = {
  buzzScore: buzzScoreRedditMarketSentimentResponseInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  totalUpvotes: s.int(),
  activeTickers: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreRedditMarketSentimentResponseInternalSchema)),
  positiveCount: s.int(),
  negativeCount: s.int(),
  neutralCount: s.int(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  drivers: s.optional(s.array(s.lazy(() => redditMarketSentimentDriverInternalSchema))),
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

export const redditMarketSentimentResponseInternalSchema: Schema<RedditMarketSentimentResponse> =
  s.object<RedditMarketSentimentResponse>(redditMarketSentimentResponseProperties, {
    additionalProperties: s.json(),
  });

export const redditMarketSentimentResponseSchema: Schema<RedditMarketSentimentResponse> = s.lazySchema(() =>
  s.object<RedditMarketSentimentResponse>(
    {
      ...redditMarketSentimentResponseProperties,
      buzzScore: buzzScoreRedditMarketSentimentResponseSchema,
      mentions: s.int().check(s.gte(0)),
      uniquePosts: s.int().check(s.gte(0)),
      subredditCount: s.int().check(s.gte(0)),
      totalUpvotes: s.int().check(s.gte(0)),
      activeTickers: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreRedditMarketSentimentResponseSchema)),
      positiveCount: s.int().check(s.gte(0)),
      negativeCount: s.int().check(s.gte(0)),
      neutralCount: s.int().check(s.gte(0)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      drivers: s.optional(s.array(s.lazy(() => redditMarketSentimentDriverSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
