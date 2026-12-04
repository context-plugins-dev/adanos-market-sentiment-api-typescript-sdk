import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreXMarketSentimentResponseInternalSchema,
  buzzScoreXMarketSentimentResponseSchema,
  type BuzzScoreXMarketSentimentResponse,
} from "./unions/buzz-score-xmarket-sentiment-response.js";
import {
  sentimentScoreXMarketSentimentResponseInternalSchema,
  sentimentScoreXMarketSentimentResponseSchema,
  type SentimentScoreXMarketSentimentResponse,
} from "./unions/sentiment-score-xmarket-sentiment-response.js";
import {
  trendXStockDetailResponseSchema,
  type TrendXStockDetailResponse,
} from "./unions/trend-xstock-detail-response.js";
import {
  xMarketSentimentDriverInternalSchema,
  xMarketSentimentDriverSchema,
  type XMarketSentimentDriver,
} from "./xmarket-sentiment-driver.js";

/** Service-level X/Twitter market sentiment across all tracked stocks. */
export type XMarketSentimentResponse = {
  /**
   * Service-wide X/Twitter heat score relative to the service's trailing 90-day baseline. Around 50
   * = normal activity, higher values = hotter-than-usual X activity.
   */
  buzzScore: BuzzScoreXMarketSentimentResponse;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and
   * author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: TrendXStockDetailResponse;
  /** Tweet mentions across the selected period */
  mentions: number;
  /** Exact distinct tweet count across the selected UTC period */
  uniqueTweets: number;
  /** Exact distinct author breadth across the selected UTC period */
  uniqueAuthors: number;
  /** Total likes across the selected period */
  totalUpvotes: number;
  /** Number of tickers with X activity in the selected period */
  activeTickers: number;
  /** Service-wide average tweet sentiment score */
  sentimentScore?: SentimentScoreXMarketSentimentResponse;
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
  /** Bullish tweet percentage */
  bullishPct: number;
  /** Bearish tweet percentage */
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
  drivers?: XMarketSentimentDriver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xMarketSentimentResponseProperties: s.Shape<XMarketSentimentResponse> = {
  buzzScore: buzzScoreXMarketSentimentResponseInternalSchema,
  trend: s.optional(s.lazy(() => trendXStockDetailResponseSchema)),
  mentions: s.int(),
  uniqueTweets: s.int(),
  uniqueAuthors: s.int(),
  totalUpvotes: s.int(),
  activeTickers: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXMarketSentimentResponseInternalSchema)),
  positiveCount: s.int(),
  negativeCount: s.int(),
  neutralCount: s.int(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  drivers: s.optional(s.array(s.lazy(() => xMarketSentimentDriverInternalSchema))),
  _keysMap: {
    buzzScore: "buzz_score",
    uniqueTweets: "unique_tweets",
    uniqueAuthors: "unique_authors",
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

export const xMarketSentimentResponseInternalSchema: Schema<XMarketSentimentResponse> =
  s.object<XMarketSentimentResponse>(xMarketSentimentResponseProperties, { additionalProperties: s.json() });

export const xMarketSentimentResponseSchema: Schema<XMarketSentimentResponse> = s.lazySchema(() =>
  s.object<XMarketSentimentResponse>(
    {
      ...xMarketSentimentResponseProperties,
      buzzScore: buzzScoreXMarketSentimentResponseSchema,
      mentions: s.int().check(s.gte(0)),
      uniqueTweets: s.int().check(s.gte(0)),
      uniqueAuthors: s.int().check(s.gte(0)),
      totalUpvotes: s.int().check(s.gte(0)),
      activeTickers: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXMarketSentimentResponseSchema)),
      positiveCount: s.int().check(s.gte(0)),
      negativeCount: s.int().check(s.gte(0)),
      neutralCount: s.int().check(s.gte(0)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      drivers: s.optional(s.array(s.lazy(() => xMarketSentimentDriverSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
