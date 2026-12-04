import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  newsMarketSentimentDriverInternalSchema,
  newsMarketSentimentDriverSchema,
  type NewsMarketSentimentDriver,
} from "./news-market-sentiment-driver.js";
import {
  buzzScoreNewsMarketSentimentResponseInternalSchema,
  buzzScoreNewsMarketSentimentResponseSchema,
  type BuzzScoreNewsMarketSentimentResponse,
} from "./unions/buzz-score-news-market-sentiment-response.js";
import {
  sentimentScoreNewsMarketSentimentResponseInternalSchema,
  sentimentScoreNewsMarketSentimentResponseSchema,
  type SentimentScoreNewsMarketSentimentResponse,
} from "./unions/sentiment-score-news-market-sentiment-response.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Service-level News market sentiment across all tracked stocks. */
export type NewsMarketSentimentResponse = {
  /**
   * Service-wide News heat score relative to the service's trailing 90-day baseline. Around 50 =
   * normal coverage heat, higher values = hotter-than-usual coverage.
   */
  buzzScore: BuzzScoreNewsMarketSentimentResponse;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: TrendNewsSearchSummary;
  /** News mentions across the selected period */
  mentions: number;
  /** Exact distinct article count across the selected UTC period */
  uniqueArticles: number;
  /** Exact distinct news-source breadth across the selected UTC period */
  sourceCount: number;
  /** Number of tickers with news activity in the selected period */
  activeTickers: number;
  /** Service-wide average news sentiment score */
  sentimentScore?: SentimentScoreNewsMarketSentimentResponse;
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
  /** Bullish news mention percentage */
  bullishPct: number;
  /** Bearish news mention percentage */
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
  drivers?: NewsMarketSentimentDriver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsMarketSentimentResponseProperties: s.Shape<NewsMarketSentimentResponse> = {
  buzzScore: buzzScoreNewsMarketSentimentResponseInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  mentions: s.int(),
  uniqueArticles: s.int(),
  sourceCount: s.int(),
  activeTickers: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsMarketSentimentResponseInternalSchema)),
  positiveCount: s.int(),
  negativeCount: s.int(),
  neutralCount: s.int(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  drivers: s.optional(s.array(s.lazy(() => newsMarketSentimentDriverInternalSchema))),
  _keysMap: {
    buzzScore: "buzz_score",
    uniqueArticles: "unique_articles",
    sourceCount: "source_count",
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

export const newsMarketSentimentResponseInternalSchema: Schema<NewsMarketSentimentResponse> =
  s.object<NewsMarketSentimentResponse>(newsMarketSentimentResponseProperties, {
    additionalProperties: s.json(),
  });

export const newsMarketSentimentResponseSchema: Schema<NewsMarketSentimentResponse> = s.lazySchema(() =>
  s.object<NewsMarketSentimentResponse>(
    {
      ...newsMarketSentimentResponseProperties,
      buzzScore: buzzScoreNewsMarketSentimentResponseSchema,
      mentions: s.int().check(s.gte(0)),
      uniqueArticles: s.int().check(s.gte(0)),
      sourceCount: s.int().check(s.gte(0)),
      activeTickers: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsMarketSentimentResponseSchema)),
      positiveCount: s.int().check(s.gte(0)),
      negativeCount: s.int().check(s.gte(0)),
      neutralCount: s.int().check(s.gte(0)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      drivers: s.optional(s.array(s.lazy(() => newsMarketSentimentDriverSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
