import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  polymarketMarketSentimentDriverInternalSchema,
  polymarketMarketSentimentDriverSchema,
  type PolymarketMarketSentimentDriver,
} from "./polymarket-market-sentiment-driver.js";
import {
  buzzScorePolymarketMarketSentimentResponseInternalSchema,
  buzzScorePolymarketMarketSentimentResponseSchema,
  type BuzzScorePolymarketMarketSentimentResponse,
} from "./unions/buzz-score-polymarket-market-sentiment-response.js";
import {
  sentimentScorePolymarketMarketSentimentResponseInternalSchema,
  sentimentScorePolymarketMarketSentimentResponseSchema,
  type SentimentScorePolymarketMarketSentimentResponse,
} from "./unions/sentiment-score-polymarket-market-sentiment-response.js";
import {
  trendPolymarketMarketSentimentResponseSchema,
  type TrendPolymarketMarketSentimentResponse,
} from "./unions/trend-polymarket-market-sentiment-response.js";
import {
  uniqueTradersPolymarketMarketSentimentResponseInternalSchema,
  uniqueTradersPolymarketMarketSentimentResponseSchema,
  type UniqueTradersPolymarketMarketSentimentResponse,
} from "./unions/unique-traders-polymarket-market-sentiment-response.js";

/** Service-level Polymarket market sentiment across all tracked stocks. */
export type PolymarketMarketSentimentResponse = {
  /**
   * Service-wide Polymarket heat score relative to the service's trailing 90-day baseline. Around
   * 50 = normal activity, higher values = hotter-than-usual Polymarket activity.
   */
  buzzScore: BuzzScorePolymarketMarketSentimentResponse;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. Null when the selected window has no measurable
   * Polymarket heat. For `from`/`to`, anchors at `to` (or now when `to` is today).
   */
  trend?: TrendPolymarketMarketSentimentResponse;
  /** Service-wide trade count in the selected period */
  tradeCount: number;
  /**
   * Sum of ticker-level catalog lifetime-overlap market counts in the selected UTC window; not a
   * cross-ticker global condition-id union
   */
  marketCount: number;
  /**
   * Sum of ticker-level currently open markets in the latest UTC-day snapshot; use this for
   * live-only market breadth
   */
  currentMarketCount: number;
  /**
   * Exact service-wide observed participant/proxy-wallet union in the selected period; null when
   * retained wallet-level trades do not fully cover the requested window
   */
  uniqueTraders?: UniqueTradersPolymarketMarketSentimentResponse;
  /** Windowed aggregated liquidity signal in USD over the selected period */
  totalLiquidity: number;
  /** Number of tickers with market activity in the selected period */
  activeTickers: number;
  /** Service-wide weighted orderbook-aware implied sentiment score */
  sentimentScore?: SentimentScorePolymarketMarketSentimentResponse;
  /**
   * Deprecated. Outcome-aware bullish market count retained for v1 compatibility; prefer
   * bullish_pct with trade_count and market_count for public analysis.
   *
   * @deprecated
   */
  positiveCount: number;
  /**
   * Deprecated. Outcome-aware bearish market count retained for v1 compatibility; prefer
   * bearish_pct with trade_count and market_count for public analysis.
   *
   * @deprecated
   */
  negativeCount: number;
  /**
   * Deprecated. Outcome-aware neutral/unclassified market count retained for v1 compatibility;
   * prefer bullish_pct, bearish_pct, trade_count and market_count for public analysis.
   *
   * @deprecated
   */
  neutralCount: number;
  /** Outcome-aware bullish market percentage */
  bullishPct: number;
  /** Outcome-aware bearish market percentage */
  bearishPct: number;
  /**
   * Daily service-wide buzz scores (oldest→newest) using the same relative baseline calibration.
   * Length = max(requested_days, 7) for successful requests; windows before platform availability
   * return HTTP 422.
   */
  trendHistory?: number[];
  /**
   * Top 5 stocks of the selected period by buzz_score. trade_count and sentiment_score cover every
   * day of the period.
   */
  drivers?: PolymarketMarketSentimentDriver[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketMarketSentimentResponseProperties: s.Shape<PolymarketMarketSentimentResponse> = {
  buzzScore: buzzScorePolymarketMarketSentimentResponseInternalSchema,
  trend: s.optional(s.lazy(() => trendPolymarketMarketSentimentResponseSchema)),
  tradeCount: s.int(),
  marketCount: s.int(),
  currentMarketCount: s.int(),
  uniqueTraders: s.optional(s.lazy(() => uniqueTradersPolymarketMarketSentimentResponseInternalSchema)),
  totalLiquidity: s.float64(),
  activeTickers: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketMarketSentimentResponseInternalSchema)),
  positiveCount: s.int(),
  negativeCount: s.int(),
  neutralCount: s.int(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  drivers: s.optional(s.array(s.lazy(() => polymarketMarketSentimentDriverInternalSchema))),
  _keysMap: {
    buzzScore: "buzz_score",
    tradeCount: "trade_count",
    marketCount: "market_count",
    currentMarketCount: "current_market_count",
    uniqueTraders: "unique_traders",
    totalLiquidity: "total_liquidity",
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

export const polymarketMarketSentimentResponseInternalSchema: Schema<PolymarketMarketSentimentResponse> =
  s.object<PolymarketMarketSentimentResponse>(polymarketMarketSentimentResponseProperties, {
    additionalProperties: s.json(),
  });

export const polymarketMarketSentimentResponseSchema: Schema<PolymarketMarketSentimentResponse> =
  s.lazySchema(() =>
    s.object<PolymarketMarketSentimentResponse>(
      {
        ...polymarketMarketSentimentResponseProperties,
        buzzScore: buzzScorePolymarketMarketSentimentResponseSchema,
        tradeCount: s.int().check(s.gte(0)),
        marketCount: s.int().check(s.gte(0)),
        currentMarketCount: s.int().check(s.gte(0)),
        uniqueTraders: s.optional(s.lazy(() => uniqueTradersPolymarketMarketSentimentResponseSchema)),
        totalLiquidity: s.float64().check(s.gte(0)),
        activeTickers: s.int().check(s.gte(0)),
        sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketMarketSentimentResponseSchema)),
        positiveCount: s.int().check(s.gte(0)),
        negativeCount: s.int().check(s.gte(0)),
        neutralCount: s.int().check(s.gte(0)),
        bullishPct: s.int().check(s.gte(0), s.lte(100)),
        bearishPct: s.int().check(s.gte(0), s.lte(100)),
        drivers: s.optional(s.array(s.lazy(() => polymarketMarketSentimentDriverSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
