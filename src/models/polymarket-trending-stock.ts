import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trendVariantRntajfSchema, type TrendVariantRntajf } from "./trend-variant-rntajf.js";
import {
  buzzScorePolymarketTrendingStockInternalSchema,
  buzzScorePolymarketTrendingStockSchema,
  type BuzzScorePolymarketTrendingStock,
} from "./unions/buzz-score-polymarket-trending-stock.js";
import {
  companyNamePolymarketStockDetailResponseSchema,
  type CompanyNamePolymarketStockDetailResponse,
} from "./unions/company-name-polymarket-stock-detail-response.js";
import {
  sentimentScorePolymarketTrendingStockInternalSchema,
  sentimentScorePolymarketTrendingStockSchema,
  type SentimentScorePolymarketTrendingStock,
} from "./unions/sentiment-score-polymarket-trending-stock.js";
import {
  uniqueTradersInternalSchema,
  uniqueTradersSchema,
  type UniqueTraders,
} from "./unions/unique-traders.js";

/** Trending stock from Polymarket in Reddit/X-compatible shape. */
export type PolymarketTrendingStock = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF (EWG)
   */
  ticker: string;
  /** Instrument Graph company name; the product name for an ETF */
  companyName?: CompanyNamePolymarketStockDetailResponse;
  /** Polymarket activity/flow discovery score (0-100); not directional sentiment */
  buzzScore: BuzzScorePolymarketTrendingStock;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend: TrendVariantRntajf;
  /** Trade count in selected period */
  tradeCount: number;
  /**
   * Distinct markets that existed for ticker within the selected UTC window, counted by
   * market-catalog lifetime overlap
   */
  marketCount: number;
  /**
   * Number of currently open markets in the latest UTC-day snapshot for ticker; use this for
   * live-only market breadth
   */
  currentMarketCount: number;
  /**
   * Exact distinct union of observed proxy and explicit maker wallet hashes for the delivered scope
   * and UTC window; null when retained wallet-level trades do not fully cover the window; not a
   * complete market-wide participant census
   */
  uniqueTraders?: UniqueTraders;
  /**
   * Orderbook-aware implied sentiment (-1 to +1); null when no directional sentiment evidence
   * exists in the selected period
   */
  sentimentScore?: SentimentScorePolymarketTrendingStock;
  /** Outcome-aware bullish market percentage */
  bullishPct: number;
  /** Outcome-aware bearish market percentage */
  bearishPct: number;
  /**
   * Windowed aggregated liquidity signal in USD over the selected period; not a current snapshot
   */
  totalLiquidity: number;
  /**
   * Recent buzz history (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values. Closed historical windows end at `to`.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketTrendingStockProperties: s.Shape<PolymarketTrendingStock> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNamePolymarketStockDetailResponseSchema)),
  buzzScore: buzzScorePolymarketTrendingStockInternalSchema,
  trend: trendVariantRntajfSchema,
  tradeCount: s.int(),
  marketCount: s.int(),
  currentMarketCount: s.int(),
  uniqueTraders: s.optional(s.lazy(() => uniqueTradersInternalSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketTrendingStockInternalSchema)),
  bullishPct: s.int(),
  bearishPct: s.int(),
  totalLiquidity: s.float64(),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    tradeCount: "trade_count",
    marketCount: "market_count",
    currentMarketCount: "current_market_count",
    uniqueTraders: "unique_traders",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalLiquidity: "total_liquidity",
    trendHistory: "trend_history",
  },
};

export const polymarketTrendingStockInternalSchema: Schema<PolymarketTrendingStock> =
  s.object<PolymarketTrendingStock>(polymarketTrendingStockProperties, { additionalProperties: s.json() });

export const polymarketTrendingStockSchema: Schema<PolymarketTrendingStock> = s.lazySchema(() =>
  s.object<PolymarketTrendingStock>(
    {
      ...polymarketTrendingStockProperties,
      buzzScore: buzzScorePolymarketTrendingStockSchema,
      tradeCount: s.int().check(s.gte(0)),
      marketCount: s.int().check(s.gte(0)),
      currentMarketCount: s.int().check(s.gte(0)),
      uniqueTraders: s.optional(s.lazy(() => uniqueTradersSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketTrendingStockSchema)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      totalLiquidity: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
