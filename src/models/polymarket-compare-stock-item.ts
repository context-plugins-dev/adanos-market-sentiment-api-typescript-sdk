import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScorePolymarketStockDetailResponseInternalSchema,
  sentimentScorePolymarketStockDetailResponseSchema,
  type SentimentScorePolymarketStockDetailResponse,
} from "./unions/sentiment-score-polymarket-stock-detail-response.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";
import {
  uniqueTradersInternalSchema,
  uniqueTradersSchema,
  type UniqueTraders,
} from "./unions/unique-traders.js";

/** Single stock item for Polymarket compare endpoint. */
export type PolymarketCompareStockItem = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF (EWG)
   */
  ticker: string;
  /**
   * Instrument Graph company name; the product name for an ETF; null for a key that is not a Graph
   * key
   */
  companyName?: CompanyName;
  /** Buzz score (0-100) */
  buzzScore: BuzzScore;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today). Null when no qualifying activity exists.
   */
  trend?: TrendNewsSearchSummary;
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
   * Orderbook-aware implied sentiment; null when no directional sentiment evidence exists in the
   * selected period
   */
  sentimentScore?: SentimentScorePolymarketStockDetailResponse;
  /** Outcome-aware bullish market percentage */
  bullishPct?: BullishPct;
  /** Outcome-aware bearish market percentage */
  bearishPct?: BearishPct;
  /**
   * Windowed aggregated liquidity signal in USD over the selected period; not a current snapshot
   */
  totalLiquidity: number;
  /**
   * Recent buzz history (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Closed historical windows end at `to`. Empty when no qualifying data
   * exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketCompareStockItemProperties: s.Shape<PolymarketCompareStockItem> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScoreInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  tradeCount: s.int(),
  marketCount: s.int(),
  currentMarketCount: s.int(),
  uniqueTraders: s.optional(s.lazy(() => uniqueTradersInternalSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketStockDetailResponseInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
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

export const polymarketCompareStockItemInternalSchema: Schema<PolymarketCompareStockItem> =
  s.object<PolymarketCompareStockItem>(polymarketCompareStockItemProperties, {
    additionalProperties: s.json(),
  });

export const polymarketCompareStockItemSchema: Schema<PolymarketCompareStockItem> = s.lazySchema(() =>
  s.object<PolymarketCompareStockItem>(
    {
      ...polymarketCompareStockItemProperties,
      buzzScore: buzzScoreSchema,
      tradeCount: s.int().check(s.gte(0)),
      marketCount: s.int().check(s.gte(0)),
      currentMarketCount: s.int().check(s.gte(0)),
      uniqueTraders: s.optional(s.lazy(() => uniqueTradersSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketStockDetailResponseSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
      totalLiquidity: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
