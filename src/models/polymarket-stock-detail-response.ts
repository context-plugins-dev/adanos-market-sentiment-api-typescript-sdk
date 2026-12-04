import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import {
  companyNamePolymarketStockDetailResponseSchema,
  type CompanyNamePolymarketStockDetailResponse,
} from "./unions/company-name-polymarket-stock-detail-response.js";
import {
  currentMarketCountInternalSchema,
  currentMarketCountSchema,
  type CurrentMarketCount,
} from "./unions/current-market-count.js";
import {
  dailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema,
  dailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "./unions/daily-trend-adanos-market-sentiment-api-documentation-polymarket-stocks.js";
import { marketCountInternalSchema, marketCountSchema, type MarketCount } from "./unions/market-count.js";
import {
  negativeCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema,
  negativeCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "./unions/negative-count-adanos-market-sentiment-api-documentation-polymarket-stocks.js";
import {
  neutralCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema,
  neutralCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "./unions/neutral-count-adanos-market-sentiment-api-documentation-polymarket-stocks.js";
import {
  periodDaysAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema,
  periodDaysAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "./unions/period-days-adanos-market-sentiment-api-documentation-polymarket-stocks.js";
import {
  positiveCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema,
  positiveCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "./unions/positive-count-adanos-market-sentiment-api-documentation-polymarket-stocks.js";
import { pulseInternalSchema, pulseSchema, type Pulse } from "./unions/pulse.js";
import {
  sentimentScorePolymarketStockDetailResponseInternalSchema,
  sentimentScorePolymarketStockDetailResponseSchema,
  type SentimentScorePolymarketStockDetailResponse,
} from "./unions/sentiment-score-polymarket-stock-detail-response.js";
import {
  topMentionsAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema,
  topMentionsAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "./unions/top-mentions-adanos-market-sentiment-api-documentation-polymarket-stocks.js";
import {
  totalLiquidityInternalSchema,
  totalLiquiditySchema,
  type TotalLiquidity,
} from "./unions/total-liquidity.js";
import { tradeCountInternalSchema, tradeCountSchema, type TradeCount } from "./unions/trade-count.js";
import {
  trendPolymarketStockDetailResponseSchema,
  type TrendPolymarketStockDetailResponse,
} from "./unions/trend-polymarket-stock-detail-response.js";
import {
  uniqueTradersInternalSchema,
  uniqueTradersSchema,
  type UniqueTraders,
} from "./unions/unique-traders.js";

/** Detailed Polymarket data for a single stock. */
export type PolymarketStockDetailResponse = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF (EWG)
   */
  ticker: string;
  /** Instrument Graph company name; the product name for an ETF */
  companyName?: CompanyNamePolymarketStockDetailResponse;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   */
  found: boolean;
  /** Buzz score (0-100) */
  buzzScore?: BuzzScore;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: TrendPolymarketStockDetailResponse;
  /** Analysis period in days */
  periodDays?: PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks;
  /** Trade count in period */
  tradeCount?: TradeCount;
  /**
   * Distinct markets that existed for ticker within the selected UTC window, counted by
   * market-catalog lifetime overlap
   */
  marketCount?: MarketCount;
  /**
   * Number of currently open markets in the latest UTC-day snapshot for ticker; use this for
   * live-only market breadth
   */
  currentMarketCount?: CurrentMarketCount;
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
  /**
   * Deprecated. Outcome-aware bullish market count retained for v1 compatibility; prefer
   * bullish_pct with trade_count and market_count for public analysis.
   *
   * @deprecated
   */
  positiveCount?: PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks;
  /**
   * Deprecated. Outcome-aware bearish market count retained for v1 compatibility; prefer
   * bearish_pct with trade_count and market_count for public analysis.
   *
   * @deprecated
   */
  negativeCount?: NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks;
  /**
   * Deprecated. Outcome-aware neutral/unclassified market count retained for v1 compatibility;
   * prefer bullish_pct, bearish_pct, trade_count and market_count for public analysis.
   *
   * @deprecated
   */
  neutralCount?: NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks;
  /** Outcome-aware bullish market percentage */
  bullishPct?: BullishPct;
  /** Outcome-aware bearish market percentage */
  bearishPct?: BearishPct;
  /**
   * Windowed aggregated liquidity signal in USD over the selected period; not a current snapshot
   */
  totalLiquidity?: TotalLiquidity;
  /** Daily activity breakdown for the selected period */
  dailyTrend?: DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks;
  /**
   * Top markets with an active/open snapshot during the retained snapshot portion of the selected
   * UTC-day period for this ticker (including the current UTC day so far), capped at 10 and sorted
   * as representative sentiment evidence: outcome-aware directional markets first, opposing signals
   * kept visible when present, then trade count, with non-open markets de-prioritized and 24h
   * volume and liquidity as tie-breakers. For windows longer than raw snapshot retention, ticker
   * analytics still use daily aggregates, while this list is limited to retained market snapshots.
   * Item prices and liquidity come from the selected in-period snapshot, not necessarily the
   * current market state. `active` indicates whether the market is currently open, so historical
   * in-period evidence can now have a non-open current state. `market_status` gives the compact
   * current state.
   */
  topMentions?: TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks;
  /**
   * Compact current Polymarket interpretation built from locally stored latest snapshot evidence.
   * Does not duplicate top-level aggregate fields; concrete market evidence remains in
   * `top_mentions`.
   */
  pulse?: Pulse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketStockDetailResponseProperties: s.Shape<PolymarketStockDetailResponse> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNamePolymarketStockDetailResponseSchema)),
  found: s.boolean(),
  buzzScore: s.optional(s.lazy(() => buzzScoreInternalSchema)),
  trend: s.optional(s.lazy(() => trendPolymarketStockDetailResponseSchema)),
  periodDays: s.optional(
    s.lazy(() => periodDaysAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema),
  ),
  tradeCount: s.optional(s.lazy(() => tradeCountInternalSchema)),
  marketCount: s.optional(s.lazy(() => marketCountInternalSchema)),
  currentMarketCount: s.optional(s.lazy(() => currentMarketCountInternalSchema)),
  uniqueTraders: s.optional(s.lazy(() => uniqueTradersInternalSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketStockDetailResponseInternalSchema)),
  positiveCount: s.optional(
    s.lazy(() => positiveCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema),
  ),
  negativeCount: s.optional(
    s.lazy(() => negativeCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema),
  ),
  neutralCount: s.optional(
    s.lazy(() => neutralCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema),
  ),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
  totalLiquidity: s.optional(s.lazy(() => totalLiquidityInternalSchema)),
  dailyTrend: s.optional(
    s.lazy(() => dailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema),
  ),
  topMentions: s.optional(
    s.lazy(() => topMentionsAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema),
  ),
  pulse: s.optional(s.lazy(() => pulseInternalSchema)),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    periodDays: "period_days",
    tradeCount: "trade_count",
    marketCount: "market_count",
    currentMarketCount: "current_market_count",
    uniqueTraders: "unique_traders",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalLiquidity: "total_liquidity",
    dailyTrend: "daily_trend",
    topMentions: "top_mentions",
  },
};

export const polymarketStockDetailResponseInternalSchema: Schema<PolymarketStockDetailResponse> =
  s.object<PolymarketStockDetailResponse>(polymarketStockDetailResponseProperties, {
    additionalProperties: s.json(),
  });

export const polymarketStockDetailResponseSchema: Schema<PolymarketStockDetailResponse> = s.lazySchema(() =>
  s.object<PolymarketStockDetailResponse>(
    {
      ...polymarketStockDetailResponseProperties,
      buzzScore: s.optional(s.lazy(() => buzzScoreSchema)),
      periodDays: s.optional(
        s.lazy(() => periodDaysAdanosMarketSentimentApiDocumentationPolymarketStocksSchema),
      ),
      tradeCount: s.optional(s.lazy(() => tradeCountSchema)),
      marketCount: s.optional(s.lazy(() => marketCountSchema)),
      currentMarketCount: s.optional(s.lazy(() => currentMarketCountSchema)),
      uniqueTraders: s.optional(s.lazy(() => uniqueTradersSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketStockDetailResponseSchema)),
      positiveCount: s.optional(
        s.lazy(() => positiveCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema),
      ),
      negativeCount: s.optional(
        s.lazy(() => negativeCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema),
      ),
      neutralCount: s.optional(
        s.lazy(() => neutralCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema),
      ),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
      totalLiquidity: s.optional(s.lazy(() => totalLiquiditySchema)),
      dailyTrend: s.optional(
        s.lazy(() => dailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocksSchema),
      ),
      topMentions: s.optional(
        s.lazy(() => topMentionsAdanosMarketSentimentApiDocumentationPolymarketStocksSchema),
      ),
      pulse: s.optional(s.lazy(() => pulseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
