import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { compareLimitErrorSchema, type CompareLimitError } from "../models/compare-limit-error.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { historicalLimitErrorSchema, type HistoricalLimitError } from "../models/historical-limit-error.js";
import {
  polymarketCompareResponseInternalSchema,
  type PolymarketCompareResponse,
} from "../models/polymarket-compare-response.js";
import {
  polymarketMarketSentimentResponseInternalSchema,
  type PolymarketMarketSentimentResponse,
} from "../models/polymarket-market-sentiment-response.js";
import {
  polymarketRawMentionsResponseInternalSchema,
  type PolymarketRawMentionsResponse,
} from "../models/polymarket-raw-mentions-response.js";
import {
  polymarketSearchResponseInternalSchema,
  type PolymarketSearchResponse,
} from "../models/polymarket-search-response.js";
import {
  polymarketStatsResponseInternalSchema,
  type PolymarketStatsResponse,
} from "../models/polymarket-stats-response.js";
import {
  polymarketStockDetailResponseInternalSchema,
  type PolymarketStockDetailResponse,
} from "../models/polymarket-stock-detail-response.js";
import {
  polymarketTrendingCountryInternalSchema,
  type PolymarketTrendingCountry,
} from "../models/polymarket-trending-country.js";
import {
  polymarketTrendingSectorInternalSchema,
  type PolymarketTrendingSector,
} from "../models/polymarket-trending-sector.js";
import {
  polymarketTrendingStockInternalSchema,
  type PolymarketTrendingStock,
} from "../models/polymarket-trending-stock.js";
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import { fromSchema, type From } from "../models/unions/from.js";
import {
  response422ComparepolymarketstocksComparePolymarketStocksSchema,
  type Response422ComparepolymarketstocksComparePolymarketStocks,
} from "../models/unions/response422-comparepolymarketstocks-compare-polymarket-stocks.js";
import {
  response422GetpolymarketmarketsentimentGetPolymarketMarketSentimentSchema,
  type Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment,
} from "../models/unions/response422-getpolymarketmarketsentiment-get-polymarket-market-sentiment.js";
import {
  response422GetpolymarketstockGetPolymarketStockSchema,
  type Response422GetpolymarketstockGetPolymarketStock,
} from "../models/unions/response422-getpolymarketstock-get-polymarket-stock.js";
import {
  response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentionsSchema,
  type Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions,
} from "../models/unions/response422-getpolymarketstockrawmentions-get-polymarket-stock-raw-mentions.js";
import {
  response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountriesSchema,
  type Response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries,
} from "../models/unions/response422-getpolymarkettrendingcountries-get-polymarket-trending-countries.js";
import {
  response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectorsSchema,
  type Response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors,
} from "../models/unions/response422-getpolymarkettrendingsectors-get-polymarket-trending-sectors.js";
import {
  response422GetpolymarkettrendingstocksGetPolymarketTrendingStocksSchema,
  type Response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks,
} from "../models/unions/response422-getpolymarkettrendingstocks-get-polymarket-trending-stocks.js";
import {
  response422SearchpolymarketstocksSearchPolymarketStocksSchema,
  type Response422SearchpolymarketstocksSearchPolymarketStocks,
} from "../models/unions/response422-searchpolymarketstocks-search-polymarket-stocks.js";
import { toSchema, type To } from "../models/unions/to.js";
import {
  typeGetPolymarketTrendingStocksSchema,
  type TypeGetPolymarketTrendingStocks,
} from "../models/unions/type-get-polymarket-trending-stocks.js";
import {
  unsupportedAssetErrorSchema,
  type UnsupportedAssetError,
} from "../models/unsupported-asset-error.js";
import type { Servers } from "../servers.js";

/**
 * Stock-related prediction markets on Polymarket. Signals come from trades, prices, liquidity and
 * order books. Activity is counted in trades and markets (`trade_count`, `market_count`).
 */
export class PolymarketStocks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Compare stocks
   *
   * @remarks
   * Compare up to 10 stock or ETF tickers side by side using Polymarket market activity.
   *
   * Use it for watchlists: one compact row per ticker. Results are sorted by `buzz_score`
   * descending and include `trend`, `trend_history`, `trade_count`, `market_count`,
   * `current_market_count`, `unique_traders`, `sentiment_score`, `bullish_pct`, `bearish_pct` and
   * `total_liquidity`. `trend` is flow momentum over the current 3 UTC days vs previous 3 UTC days
   * using trades, volume, market breadth and liquidity; not price movement. For `from`/`to`,
   * anchors at `to` (or now when `to` is today). Each requested ticker gets one row. Tickers are
   * Instrument Graph keys, as on `/stock/{ticker}`; keys used before the Graph switch are not
   * rewritten. Keys without activity in the period, including keys that are not Graph keys, return
   * zeroed metrics. Keys that are not Graph keys have no company name; use `/search` to find a key.
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.ComparePolymarketStocksError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  comparePolymarketStocks(
    request: PolymarketStocks.ComparePolymarketStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<PolymarketCompareResponse, PolymarketStocks.ComparePolymarketStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/compare",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "tickers", value: request.tickers, schema: s.string() },
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketCompareResponseInternalSchema },
        errorFactory: PolymarketStocks.ComparePolymarketStocksError,
      },
      options,
    );
  }

  /**
   * Market sentiment
   *
   * @remarks
   * Returns one reading for all stock-related Polymarket activity: overall buzz, sentiment split,
   * activity trend, breadth and the `drivers` behind it, ranked by `buzz_score`.
   *
   * Here `buzz_score` compares overall Polymarket stock-market activity with its own trailing
   * 90-day baseline:
   * - around `50` = normal market activity
   * - higher = more active than usual
   * - lower = quieter than usual
   *
   * `trend` is flow momentum over the current 3 UTC days vs previous 3 UTC days using trades,
   * volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or
   * now when `to` is today).
   *
   * Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketMarketSentimentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketMarketSentiment(
    request: PolymarketStocks.GetPolymarketMarketSentimentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolymarketMarketSentimentResponse, PolymarketStocks.GetPolymarketMarketSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/market-sentiment",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketMarketSentimentResponseInternalSchema },
        errorFactory: PolymarketStocks.GetPolymarketMarketSentimentError,
      },
      options,
    );
  }

  /**
   * Dataset statistics
   *
   * @remarks
   * Returns high-level database coverage metrics for the Polymarket stock dataset.
   *
   * Use this endpoint to understand how much market activity is indexed:
   * - total aggregated trade activity
   * - total distinct markets captured
   * - unique stock tickers with indexed Polymarket market rows
   * - currently open markets and tickers
   * - today's UTC trade activity, traded markets and traded tickers
   * - supported ticker count from the reference universe
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketStatsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketStats(
    options?: RequestOptions,
  ): ApiPromise<PolymarketStatsResponse, PolymarketStocks.GetPolymarketStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/stats",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketStatsResponseInternalSchema },
        errorFactory: PolymarketStocks.GetPolymarketStatsError,
      },
      options,
    );
  }

  /**
   * Stock sentiment
   *
   * @remarks
   * Returns Polymarket-based sentiment and activity for one stock ticker.
   *
   * The response combines:
   * - Period metrics for the date window defined by `from`/`to`.
   * - Representative market-level evidence in `top_mentions`.
   * - A compact current market read in `pulse`.
   *
   * **Fields:**
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware sentiment derived from
   *   Polymarket market prices and outcomes
   * - `buzz_score`: normalized activity score for the selected period; both bullish and bearish
   *   activity can increase buzz
   * - `trend`: recent flow momentum, comparing the current 3 UTC days with the previous 3 UTC days
   *   using trades, volume, market breadth and liquidity; this is not stock price movement
   * - `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: period activity, breadth,
   *   observed participation and liquidity
   * - `daily_trend`: daily activity and sentiment values for the selected window
   * - `top_mentions`: representative Polymarket markets behind the ticker-level signals, including
   *   market-level `sentiment_score` and `buzz_score`
   * - `pulse`: compact current interpretation from the latest stored open-market snapshots
   *
   * **Notes:**
   * - `pulse` describes the current state and does not repeat the aggregate fields. Use
   *   `top_mentions` for concrete market examples.
   * - `top_mentions` includes only markets observed active/open in the selected period; ranking
   *   prioritizes outcome-aware directional evidence, keeps opposing signals visible when present,
   *   then uses trade count, market status, volume and liquidity as tie-breakers.
   * - Prices, volume and liquidity in `top_mentions` come from the selected in-period snapshot, not
   *   necessarily the latest live market state.
   * - `active` indicates whether the market is currently open, so older in-period evidence can now
   *   be inactive, resolved or expired.
   * - `market_status` can be `tradable`, `open`, `resolved`, `expired` or `inactive`.
   * - For windows longer than snapshot retention, aggregate metrics still come from daily
   *   aggregates, while `top_mentions` is limited to retained market snapshots.
   * - `ticker` is an Instrument Graph key: a stock's company key (`SKHY` for SK hynix, `BNY`), an
   *   ETF's product key (`EWG`). Use `/search` to find a key by name or listing symbol.
   * - Returns `200` with `found: false` when the key is a Graph key but this service has no
   *   qualifying data in the requested window. Returns `404` when the key is not a Graph key,
   *   including keys used before the Graph switch (for example `BK`, `DAX`); there is no fallback
   *   or redirect. Returns `503` when the key lookup is unavailable.
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketStockError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketStock(
    request: PolymarketStocks.GetPolymarketStockRequest,
    options?: RequestOptions,
  ): ApiPromise<PolymarketStockDetailResponse, PolymarketStocks.GetPolymarketStockError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/stock/{ticker}",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketStockDetailResponseInternalSchema },
        errorFactory: PolymarketStocks.GetPolymarketStockError,
      },
      options,
    );
  }

  /**
   * Raw mentions
   *
   * @remarks
   * Returns raw Polymarket market snapshot rows for a specific ticker within the live raw-data
   * retention window. **Professional account required.** Free and Hobby accounts cannot use this
   * endpoint.
   *
   * **Use this endpoint when you need:**
   * - original market questions, prices, liquidity, volume, trade counters and timestamps
   * - outcome-aware market price sentiment for individual snapshot rows
   * - repeated snapshots for the same market over time
   *
   * **Notes:**
   * - Use `from` and `to` for explicit UTC date windows
   * - Results are ordered newest first and support deterministic `offset` + `limit` pagination
   * - Graph keys with no rows return `200` with `results=[]`
   * - keys that are not Graph keys return `404`, regardless of the requested window or offset;
   *   `503` when the key lookup is unavailable
   * - The same `condition_id` can appear multiple times across different `fetched_at` snapshots
   * - `active` indicates whether the market is currently open, using the latest stored state for
   *   that `condition_id`; `market_status` compactly distinguishes `tradable`, `open`, `resolved`,
   *   `expired` and `inactive`
   * - `buy_trades` and `sell_trades` are activity counters, not bullish/bearish sentiment
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketStockRawMentionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketStockRawMentions(
    request: PolymarketStocks.GetPolymarketStockRawMentionsRequest,
    options?: RequestOptions,
  ): ApiPromise<PolymarketRawMentionsResponse, PolymarketStocks.GetPolymarketStockRawMentionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/stock/{ticker}/mentions",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketRawMentionsResponseInternalSchema },
        errorFactory: PolymarketStocks.GetPolymarketStockRawMentionsError,
      },
      options,
    );
  }

  /**
   * Trending countries
   *
   * @remarks
   * Returns the countries with the strongest aggregated Polymarket prediction-market activity in
   * the selected period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: flow momentum over the current 3 UTC days vs previous 3 UTC days using trades,
   *   volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: activity, breadth,
   *   observed participation and liquidity signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware market sentiment signals
   * - `top_tickers`: up to 5 tickers driving the country result
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketTrendingCountriesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketTrendingCountries(
    request: PolymarketStocks.GetPolymarketTrendingCountriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolymarketTrendingCountry[], PolymarketStocks.GetPolymarketTrendingCountriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/trending/countries",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => polymarketTrendingCountryInternalSchema)) },
        errorFactory: PolymarketStocks.GetPolymarketTrendingCountriesError,
      },
      options,
    );
  }

  /**
   * Trending sectors
   *
   * @remarks
   * Returns the sectors with the strongest aggregated Polymarket prediction-market activity in the
   * selected period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: flow momentum over the current 3 UTC days vs previous 3 UTC days using trades,
   *   volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: activity, breadth,
   *   observed participation and liquidity signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware market sentiment signals
   * - `top_tickers`: up to 5 tickers driving the sector result
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketTrendingSectorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketTrendingSectors(
    request: PolymarketStocks.GetPolymarketTrendingSectorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolymarketTrendingSector[], PolymarketStocks.GetPolymarketTrendingSectorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/trending/sectors",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => polymarketTrendingSectorInternalSchema)) },
        errorFactory: PolymarketStocks.GetPolymarketTrendingSectorsError,
      },
      options,
    );
  }

  /**
   * Trending stocks
   *
   * @remarks
   * Returns the stocks with the strongest Polymarket prediction-market activity in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking; bullish and bearish market
   *   activity can both rank highly
   * - `trend`: flow momentum over the current 3 UTC days vs previous 3 UTC days using trades,
   *   volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware market sentiment signals
   * - `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: activity, breadth,
   *   observed participation and liquidity signals
   * - `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values. For a
   *   closed single-day window with an available final Daily score, the final value equals
   *   `buzz_score`; live and multi-day values can differ. Missing days are `0.0`
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.GetPolymarketTrendingStocksError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketTrendingStocks(
    request: PolymarketStocks.GetPolymarketTrendingStocksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PolymarketTrendingStock[], PolymarketStocks.GetPolymarketTrendingStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/trending",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => typeGetPolymarketTrendingStocksSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => polymarketTrendingStockInternalSchema)) },
        errorFactory: PolymarketStocks.GetPolymarketTrendingStocksError,
      },
      options,
    );
  }

  /**
   * Search stocks
   *
   * @remarks
   * Search the Instrument Graph's stocks and ETFs by key, company name, alias or listing symbol,
   * then enrich the matches with Polymarket activity. `ticker` is the Graph key every Polymarket
   * endpoint accepts (a stock's company key, an ETF's product key); a listing symbol such as
   * `HXSCL` finds its company here but is not accepted by other endpoints. Results prioritize exact
   * key matches first, then prefixes, then name/alias matches, with Polymarket trade counts
   * breaking ties, and include a compact `summary` block for the last 7 UTC calendar days.
   *
   * @returns Successful Response
   *
   * @throws {@link PolymarketStocks.SearchPolymarketStocksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchPolymarketStocks(
    request: PolymarketStocks.SearchPolymarketStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<PolymarketSearchResponse, PolymarketStocks.SearchPolymarketStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/search",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "q", value: request.q, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketSearchResponseInternalSchema },
        errorFactory: PolymarketStocks.SearchPolymarketStocksError,
      },
      options,
    );
  }
}

export namespace PolymarketStocks {
  export type ComparePolymarketStocksRequest = {
    /**
     * Comma-separated Instrument Graph keys (max 10), same grammar as `/stock/{ticker}`. Keys that
     * are not Graph keys return zero-activity rows without a company name.
     */
    tickers: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const comparePolymarketStocksRequestSchema: Schema<ComparePolymarketStocksRequest> = s.lazySchema(
    () =>
      s.object<ComparePolymarketStocksRequest>({
        tickers: s.string().check(s.maxLength(512)),
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
      }),
  );

  export class ComparePolymarketStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422ComparepolymarketstocksComparePolymarketStocks",
          Response422ComparepolymarketstocksComparePolymarketStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ComparePolymarketStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422ComparepolymarketstocksComparePolymarketStocks",
        decode: { kind: "json", schema: response422ComparepolymarketstocksComparePolymarketStocksSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
    ];
  }

  export type GetPolymarketMarketSentimentRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class GetPolymarketMarketSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment",
          Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketMarketSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment",
        decode: {
          kind: "json",
          schema: response422GetpolymarketmarketsentimentGetPolymarketMarketSentimentSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetPolymarketStatsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketStatsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetPolymarketStockRequest = {
    /**
     * Instrument Graph key, case-insensitive: the company key for a stock (AAPL, BNY, BRK, SKHY),
     * the product key for an ETF (SPY, EWG). 1-32 ASCII letters/digits with an optional documented
     * venue suffix (SAP.DE). Share classes (BRK.A, BRK-B), cashtags and unknown suffixes return
     * 422; other keys that are not Graph keys return 404. Listing aliases and keys used before the
     * Graph switch are not accepted; use `/search` to find a company's key.
     */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const getPolymarketStockRequestSchema: Schema<GetPolymarketStockRequest> = s.lazySchema(() =>
    s.object<GetPolymarketStockRequest>({
      ticker: s
        .string()
        .check(
          s.pattern(
            "^(?=[A-Za-z0-9.]{1,32}$)[A-Za-z0-9]+(?:\\.(?:[Aa][Ee]|[Aa][Ss]|[Aa][Tt]|[Aa][Xx]|[Bb][Aa]|[Bb][Dd]|[Bb][Kk]|[Bb][Oo]|[Bb][Rr]|[Cc][Aa]|[Cc][Ll]|[Cc][Nn]|[Cc][Oo]|[Dd][Ee]|[Dd][Uu]|[Ff]|[Hh][Aa]|[Hh][Ee]|[Hh][Kk]|[Hh][Mm]|[Ii][Cc]|[Ii][Rr]|[Ii][Ss]|[Jj][Kk]|[Jj][Oo]|[Kk][Ll]|[Kk][Qq]|[Kk][Ss]|[Kk][Ww]|[Ll]|[Ll][Ss]|[Mm][Cc]|[Mm][Ii]|[Mm][Uu]|[Mm][Xx]|[Nn][Ee]|[Nn][Ss]|[Nn][Zz]|[Oo][Ll]|[Pp][Aa]|[Pp][Rr]|[Pp][Ss]|[Qq][Aa]|[Rr][Oo]|[Ss][Aa]|[Ss][Aa][Uu]|[Ss][Gg]|[Ss][Ii]|[Ss][Nn]|[Ss][Ss]|[Ss][Tt]|[Ss][Ww]|[Ss][Zz]|[Tt]|[Tt][Aa]|[Tt][Oo]|[Tt][Ww]|[Tt][Ww][Oo]|[Vv]|[Vv][Ii]|[Vv][Nn]|[Ww][Aa]))?$(?![\\s\\S])",
          ),
        ),
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
    }),
  );

  export class GetPolymarketStockError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetpolymarketstockGetPolymarketStock",
          Response422GetpolymarketstockGetPolymarketStock
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketStockError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetpolymarketstockGetPolymarketStock",
        decode: { kind: "json", schema: response422GetpolymarketstockGetPolymarketStockSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 404,
        kind: "unsupportedAssetError",
        decode: { kind: "json", schema: unsupportedAssetErrorSchema },
      },
    ];
  }

  export type GetPolymarketStockRawMentionsRequest = {
    /**
     * Instrument Graph key, case-insensitive: the company key for a stock (AAPL, BNY, BRK, SKHY),
     * the product key for an ETF (SPY, EWG). 1-32 ASCII letters/digits with an optional documented
     * venue suffix (SAP.DE). Share classes (BRK.A, BRK-B), cashtags and unknown suffixes return
     * 422; other keys that are not Graph keys return 404. Listing aliases and keys used before the
     * Graph switch are not accepted; use `/search` to find a company's key.
     */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of raw Polymarket snapshot rows to return @default 50 */
    limit?: number;
    /** Number of raw mention rows to skip for offset-based pagination. @default 0 */
    offset?: number;
  };

  export const getPolymarketStockRawMentionsRequestSchema: Schema<GetPolymarketStockRawMentionsRequest> =
    s.lazySchema(() =>
      s.object<GetPolymarketStockRawMentionsRequest>({
        ticker: s
          .string()
          .check(
            s.pattern(
              "^(?=[A-Za-z0-9.]{1,32}$)[A-Za-z0-9]+(?:\\.(?:[Aa][Ee]|[Aa][Ss]|[Aa][Tt]|[Aa][Xx]|[Bb][Aa]|[Bb][Dd]|[Bb][Kk]|[Bb][Oo]|[Bb][Rr]|[Cc][Aa]|[Cc][Ll]|[Cc][Nn]|[Cc][Oo]|[Dd][Ee]|[Dd][Uu]|[Ff]|[Hh][Aa]|[Hh][Ee]|[Hh][Kk]|[Hh][Mm]|[Ii][Cc]|[Ii][Rr]|[Ii][Ss]|[Jj][Kk]|[Jj][Oo]|[Kk][Ll]|[Kk][Qq]|[Kk][Ss]|[Kk][Ww]|[Ll]|[Ll][Ss]|[Mm][Cc]|[Mm][Ii]|[Mm][Uu]|[Mm][Xx]|[Nn][Ee]|[Nn][Ss]|[Nn][Zz]|[Oo][Ll]|[Pp][Aa]|[Pp][Rr]|[Pp][Ss]|[Qq][Aa]|[Rr][Oo]|[Ss][Aa]|[Ss][Aa][Uu]|[Ss][Gg]|[Ss][Ii]|[Ss][Nn]|[Ss][Ss]|[Ss][Tt]|[Ss][Ww]|[Ss][Zz]|[Tt]|[Tt][Aa]|[Tt][Oo]|[Tt][Ww]|[Tt][Ww][Oo]|[Vv]|[Vv][Ii]|[Vv][Nn]|[Ww][Aa]))?$(?![\\s\\S])",
            ),
          ),
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
      }),
    );

  export class GetPolymarketStockRawMentionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions",
          Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketStockRawMentionsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions",
        decode: {
          kind: "json",
          schema: response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentionsSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 404,
        kind: "unsupportedAssetError",
        decode: { kind: "json", schema: unsupportedAssetErrorSchema },
      },
    ];
  }

  export type GetPolymarketTrendingCountriesRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum countries to return @default 20 */
    limit?: number;
    /** Number of items to skip @default 0 */
    offset?: number;
  };

  export const getPolymarketTrendingCountriesRequestSchema: Schema<GetPolymarketTrendingCountriesRequest> =
    s.lazySchema(() =>
      s.object<GetPolymarketTrendingCountriesRequest>({
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
      }),
    );

  export class GetPolymarketTrendingCountriesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries",
          Response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketTrendingCountriesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries",
        decode: {
          kind: "json",
          schema: response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountriesSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetPolymarketTrendingSectorsRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum sectors to return @default 20 */
    limit?: number;
    /** Number of items to skip @default 0 */
    offset?: number;
  };

  export const getPolymarketTrendingSectorsRequestSchema: Schema<GetPolymarketTrendingSectorsRequest> =
    s.lazySchema(() =>
      s.object<GetPolymarketTrendingSectorsRequest>({
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
      }),
    );

  export class GetPolymarketTrendingSectorsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors",
          Response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketTrendingSectorsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors",
        decode: {
          kind: "json",
          schema: response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectorsSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetPolymarketTrendingStocksRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum stocks to return @default 20 */
    limit?: number;
    /** Number of items to skip @default 0 */
    offset?: number;
    /** Filter by asset type. Omit or use 'all' for all assets. */
    type?: TypeGetPolymarketTrendingStocks;
  };

  export const getPolymarketTrendingStocksRequestSchema: Schema<GetPolymarketTrendingStocksRequest> =
    s.lazySchema(() =>
      s.object<GetPolymarketTrendingStocksRequest>({
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        type: s.optional(s.lazy(() => typeGetPolymarketTrendingStocksSchema)),
      }),
    );

  export class GetPolymarketTrendingStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks",
          Response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolymarketTrendingStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks",
        decode: {
          kind: "json",
          schema: response422GetpolymarkettrendingstocksGetPolymarketTrendingStocksSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type SearchPolymarketStocksRequest = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchPolymarketStocksRequestSchema: Schema<SearchPolymarketStocksRequest> = s.lazySchema(() =>
    s.object<SearchPolymarketStocksRequest>({
      q: s.string().check(s.minLength(2), s.maxLength(50)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchPolymarketStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<
          "response422SearchpolymarketstocksSearchPolymarketStocks",
          Response422SearchpolymarketstocksSearchPolymarketStocks
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchPolymarketStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422SearchpolymarketstocksSearchPolymarketStocks",
        decode: { kind: "json", schema: response422SearchpolymarketstocksSearchPolymarketStocksSchema },
      },
    ];
  }
}
