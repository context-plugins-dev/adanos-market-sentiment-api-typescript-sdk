import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trend3Schema, type Trend3 } from "./trend3.js";
import { buzzScore7InternalSchema, buzzScore7Schema, type BuzzScore7 } from "./unions/buzz-score7.js";
import {
  sentimentScore7InternalSchema,
  sentimentScore7Schema,
  type SentimentScore7,
} from "./unions/sentiment-score7.js";
import {
  uniqueTraders3InternalSchema,
  uniqueTraders3Schema,
  type UniqueTraders3,
} from "./unions/unique-traders3.js";

/** Trending country on Polymarket. */
export type PolymarketTrendingCountry = {
  /**
   * Aggregated activity/flow buzz score using trades, volume, breadth, liquidity and participation
   */
  buzzScore: BuzzScore7;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend: Trend3;
  /** Total trade count in period */
  tradeCount: number;
  /**
   * Sum of ticker-level catalog lifetime-overlap market counts in the selected UTC window for this
   * dimension; not a cross-ticker condition-id union
   */
  marketCount: number;
  /**
   * Sum of ticker-level currently open markets in the latest UTC-day snapshot; use this for
   * live-only market breadth
   */
  currentMarketCount: number;
  /** Unique tickers in dimension */
  uniqueTickers: number;
  /**
   * Exact distinct union of observed proxy and explicit maker wallet hashes for the dimension and
   * UTC window; null when retained wallet-level trades do not fully cover the window
   */
  uniqueTraders?: UniqueTraders3;
  /** Weighted implied sentiment; null when no underlying trades exist in the selected period */
  sentimentScore?: SentimentScore7;
  /** Outcome-aware bullish market percentage */
  bullishPct: number;
  /** Outcome-aware bearish market percentage */
  bearishPct: number;
  /**
   * Windowed aggregated liquidity signal in USD over the selected period; not a current snapshot
   */
  totalLiquidity: number;
  /**
   * Daily dimension buzz scores (oldest to newest). Length follows the resolved period, with a
   * minimum of 7 values. Every slot describes only its UTC calendar day. The live final value
   * describes today so far and can differ from period buzz_score. Closed historical windows end at
   * `to`.
   */
  trendHistory: number[];
  /** Top 5 tickers by trade_count */
  topTickers: string[];
  /** Country name */
  country: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketTrendingCountryProperties: s.Shape<PolymarketTrendingCountry> = {
  buzzScore: buzzScore7InternalSchema,
  trend: trend3Schema,
  tradeCount: s.int(),
  marketCount: s.int(),
  currentMarketCount: s.int(),
  uniqueTickers: s.int(),
  uniqueTraders: s.optional(s.lazy(() => uniqueTraders3InternalSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore7InternalSchema)),
  bullishPct: s.int(),
  bearishPct: s.int(),
  totalLiquidity: s.float64(),
  trendHistory: s.array(s.float64()),
  topTickers: s.array(s.string()),
  country: s.string(),
  _keysMap: {
    buzzScore: "buzz_score",
    tradeCount: "trade_count",
    marketCount: "market_count",
    currentMarketCount: "current_market_count",
    uniqueTickers: "unique_tickers",
    uniqueTraders: "unique_traders",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalLiquidity: "total_liquidity",
    trendHistory: "trend_history",
    topTickers: "top_tickers",
  },
};

export const polymarketTrendingCountryInternalSchema: Schema<PolymarketTrendingCountry> =
  s.object<PolymarketTrendingCountry>(polymarketTrendingCountryProperties, {
    additionalProperties: s.json(),
  });

export const polymarketTrendingCountrySchema: Schema<PolymarketTrendingCountry> = s.lazySchema(() =>
  s.object<PolymarketTrendingCountry>(
    {
      ...polymarketTrendingCountryProperties,
      buzzScore: buzzScore7Schema,
      tradeCount: s.int().check(s.gte(0)),
      marketCount: s.int().check(s.gte(0)),
      currentMarketCount: s.int().check(s.gte(0)),
      uniqueTickers: s.int().check(s.gte(0)),
      uniqueTraders: s.optional(s.lazy(() => uniqueTraders3Schema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScore7Schema)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      totalLiquidity: s.float64().check(s.gte(0)),
      topTickers: s.array(s.string()).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);
