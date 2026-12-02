import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Polymarket service statistics. */
export type PolymarketStatsResponse = {
  /** Total Polymarket trade activity from daily aggregates */
  totalTrades: number;
  /** Distinct Polymarket condition_id count */
  totalMarkets: number;
  /** Distinct tickers with Polymarket market rows in the database */
  uniqueTickers: number;
  /**
   * Currently open Polymarket markets where active=true, closed=false and end_date has not passed
   *
   * @default 0
   */
  openMarketsCurrent?: number;
  /** Distinct tickers with at least one currently open Polymarket market @default 0 */
  openTickersCurrent?: number;
  /** Distinct Polymarket condition_id values with UTC-day trade activity @default 0 */
  tradedMarketsToday?: number;
  /** Distinct tickers with UTC-day Polymarket trade activity @default 0 */
  tradedTickersToday?: number;
  /** Polymarket trade activity during today's UTC date @default 0 */
  tradesToday?: number;
  /**
   * Number of Instrument Graph keys Polymarket accepts (company keys and ETF product keys), as on
   * News
   */
  supportedTickers: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketStatsResponseProperties: s.Shape<PolymarketStatsResponse> = {
  totalTrades: s.int(),
  totalMarkets: s.int(),
  uniqueTickers: s.int(),
  openMarketsCurrent: s.defaulted(s.int(), 0),
  openTickersCurrent: s.defaulted(s.int(), 0),
  tradedMarketsToday: s.defaulted(s.int(), 0),
  tradedTickersToday: s.defaulted(s.int(), 0),
  tradesToday: s.defaulted(s.int(), 0),
  supportedTickers: s.int(),
  _keysMap: {
    totalTrades: "total_trades",
    totalMarkets: "total_markets",
    uniqueTickers: "unique_tickers",
    openMarketsCurrent: "open_markets_current",
    openTickersCurrent: "open_tickers_current",
    tradedMarketsToday: "traded_markets_today",
    tradedTickersToday: "traded_tickers_today",
    tradesToday: "trades_today",
    supportedTickers: "supported_tickers",
  },
};

export const polymarketStatsResponseInternalSchema: Schema<PolymarketStatsResponse> =
  s.object<PolymarketStatsResponse>(polymarketStatsResponseProperties, { additionalProperties: s.json() });

export const polymarketStatsResponseSchema: Schema<PolymarketStatsResponse> = s.lazySchema(() =>
  s.object<PolymarketStatsResponse>(
    {
      ...polymarketStatsResponseProperties,
      totalTrades: s.int().check(s.gte(0)),
      totalMarkets: s.int().check(s.gte(0)),
      uniqueTickers: s.int().check(s.gte(0)),
      openMarketsCurrent: s.defaulted(s.int().check(s.gte(0)), 0),
      openTickersCurrent: s.defaulted(s.int().check(s.gte(0)), 0),
      tradedMarketsToday: s.defaulted(s.int().check(s.gte(0)), 0),
      tradedTickersToday: s.defaulted(s.int().check(s.gte(0)), 0),
      tradesToday: s.defaulted(s.int().check(s.gte(0)), 0),
      supportedTickers: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
