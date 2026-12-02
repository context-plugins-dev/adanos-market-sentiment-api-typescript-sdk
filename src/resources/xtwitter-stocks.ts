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
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import {
  stockExplanationResponseSchema,
  type StockExplanationResponse,
} from "../models/stock-explanation-response.js";
import { fromSchema, type From } from "../models/unions/from.js";
import {
  response422Comparexstocks1Schema,
  type Response422Comparexstocks1,
} from "../models/unions/response422-comparexstocks1.js";
import {
  response422Getxmarketsentiment1Schema,
  type Response422Getxmarketsentiment1,
} from "../models/unions/response422-getxmarketsentiment1.js";
import {
  response422Getxstockexplanation1Schema,
  type Response422Getxstockexplanation1,
} from "../models/unions/response422-getxstockexplanation1.js";
import {
  response422Getxstockrawmentions1Schema,
  type Response422Getxstockrawmentions1,
} from "../models/unions/response422-getxstockrawmentions1.js";
import {
  response422Getxstocksentiment1Schema,
  type Response422Getxstocksentiment1,
} from "../models/unions/response422-getxstocksentiment1.js";
import {
  response422Getxtrendingcountries1Schema,
  type Response422Getxtrendingcountries1,
} from "../models/unions/response422-getxtrendingcountries1.js";
import {
  response422Getxtrendingsectors1Schema,
  type Response422Getxtrendingsectors1,
} from "../models/unions/response422-getxtrendingsectors1.js";
import {
  response422Getxtrendingstocks1Schema,
  type Response422Getxtrendingstocks1,
} from "../models/unions/response422-getxtrendingstocks1.js";
import {
  response422Searchxstocks1Schema,
  type Response422Searchxstocks1,
} from "../models/unions/response422-searchxstocks1.js";
import { toSchema, type To } from "../models/unions/to.js";
import { type11Schema, type Type11 } from "../models/unions/type11.js";
import {
  unsupportedAssetErrorSchema,
  type UnsupportedAssetError,
} from "../models/unsupported-asset-error.js";
import { xCompareResponseInternalSchema, type XCompareResponse } from "../models/xcompare-response.js";
import {
  xMarketSentimentResponseInternalSchema,
  type XMarketSentimentResponse,
} from "../models/xmarket-sentiment-response.js";
import {
  xRawMentionsResponseInternalSchema,
  type XRawMentionsResponse,
} from "../models/xraw-mentions-response.js";
import { xSearchResponseInternalSchema, type XSearchResponse } from "../models/xsearch-response.js";
import { xStatsResponseSchema, type XStatsResponse } from "../models/xstats-response.js";
import {
  xStockDetailResponseInternalSchema,
  type XStockDetailResponse,
} from "../models/xstock-detail-response.js";
import { xTrendingCountryInternalSchema, type XTrendingCountry } from "../models/xtrending-country.js";
import { xTrendingSectorInternalSchema, type XTrendingSector } from "../models/xtrending-sector.js";
import { xTrendingStockInternalSchema, type XTrendingStock } from "../models/xtrending-stock.js";
import type { Servers } from "../servers.js";

/**
 * Stock discussion on X/Twitter, collected from cashtag tweets and their replies. Likes are
 * reported as `total_upvotes`.
 */
export class XTwitterStocks {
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
   * Compare up to 10 stocks side by side using X/Twitter metrics over the same UTC calendar-day
   * period.
   *
   * Use it for watchlists: one compact row per ticker. Results are sorted by `buzz_score`
   * descending and include `trend`, `trend_history`, `mentions`, `unique_tweets`,
   * `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`. `trend` is activity
   * momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author
   * breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today). Each
   * requested ticker gets one row. Tickers without activity in the period, including unsupported
   * ones, return zeroed metrics. Unsupported tickers have no company name; use `/search` to check
   * support.
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.CompareXStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  compareXStocks(
    request: XTwitterStocks.CompareXStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<XCompareResponse, XTwitterStocks.CompareXStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/x/stocks/v1/compare"),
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
        success: { kind: "json", schema: xCompareResponseInternalSchema },
        errorFactory: XTwitterStocks.CompareXStocksError,
      },
      options,
    );
  }

  /**
   * Market sentiment
   *
   * @remarks
   * Returns one reading for all X/Twitter stock discussion: overall buzz, sentiment split, activity
   * trend, breadth and the `drivers` behind it, ranked by `buzz_score`.
   *
   * Here `buzz_score` compares overall X stock discussion with its own trailing 90-day baseline:
   * - around `50` = normal X market activity
   * - higher = more active than usual
   * - lower = quieter than usual
   *
   * `trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   * likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when
   * `to` is today).
   *
   * Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXMarketSentimentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXMarketSentiment(
    request: XTwitterStocks.GetXMarketSentimentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<XMarketSentimentResponse, XTwitterStocks.GetXMarketSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/x/stocks/v1/market-sentiment",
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
        success: { kind: "json", schema: xMarketSentimentResponseInternalSchema },
        errorFactory: XTwitterStocks.GetXMarketSentimentError,
      },
      options,
    );
  }

  /**
   * Dataset statistics
   *
   * @remarks
   * Returns high-level coverage and freshness metrics for the X/Twitter dataset.
   *
   * Includes:
   * - total X mentions in the database
   * - number of unique tickers with X mentions
   * - today's UTC X mention and distinct ticker counts
   * - supported ticker count from the reference universe
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXStatsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXStats(options?: RequestOptions): ApiPromise<XStatsResponse, XTwitterStocks.GetXStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/x/stocks/v1/stats"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: xStatsResponseSchema },
        errorFactory: XTwitterStocks.GetXStatsError,
      },
      options,
    );
  }

  /**
   * AI explanation
   *
   * @remarks
   * Returns an AI-generated explanation for why a stock is trending on X/Twitter, anchored to tweet
   * evidence with other platforms used only as cross-check context.
   *
   * **Includes:**
   * - `explanation`: 1-2 sentence summary of why the stock is trending
   * - `cached`: whether this was served from cache
   * - `generated_at`: when the explanation was generated
   * - `model`: the language model that wrote the explanation
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXStockExplanationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXStockExplanation(
    request: XTwitterStocks.GetXStockExplanationRequest,
    options?: RequestOptions,
  ): ApiPromise<StockExplanationResponse, XTwitterStocks.GetXStockExplanationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/x/stocks/v1/stock/{ticker}/explain",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stockExplanationResponseSchema },
        errorFactory: XTwitterStocks.GetXStockExplanationError,
      },
      options,
    );
  }

  /**
   * Raw mentions
   *
   * @remarks
   * Returns raw tweet rows for a specific ticker within the live raw-data retention window.
   * **Professional account required.** Free and Hobby accounts cannot use this endpoint.
   *
   * **Use this endpoint when you need:**
   * - tweet-level snippets
   * - original timestamps
   * - engagement counters on the raw rows
   *
   * **Notes:**
   * - Use `from` and `to` for explicit UTC date windows
   * - Results are ordered newest first and support deterministic `offset` + `limit` pagination
   * - empty result sets return `200` with `results=[]`
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXStockRawMentionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXStockRawMentions(
    request: XTwitterStocks.GetXStockRawMentionsRequest,
    options?: RequestOptions,
  ): ApiPromise<XRawMentionsResponse, XTwitterStocks.GetXStockRawMentionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/x/stocks/v1/stock/{ticker}/mentions",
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
        success: { kind: "json", schema: xRawMentionsResponseInternalSchema },
        errorFactory: XTwitterStocks.GetXStockRawMentionsError,
      },
      options,
    );
  }

  /**
   * Stock sentiment
   *
   * @remarks
   * Returns the X/Twitter report for one stock ticker.
   *
   * **Includes:**
   * - `buzz_score`: normalized X/Twitter activity score for the selected period
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when
   *   `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `unique_tweets`, `total_upvotes`: volume and engagement signals
   * - `daily_trend`: daily X/Twitter activity and sentiment values
   * - `top_tweets`: representative high-engagement tweets from the selected period
   *
   * Returns `200` with `found: false` when the ticker is supported but this service has no
   * qualifying data in the requested window. Returns `404` only when the ticker is unsupported.
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXStockSentimentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXStockSentiment(
    request: XTwitterStocks.GetXStockSentimentRequest,
    options?: RequestOptions,
  ): ApiPromise<XStockDetailResponse, XTwitterStocks.GetXStockSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/x/stocks/v1/stock/{ticker}",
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
        success: { kind: "json", schema: xStockDetailResponseInternalSchema },
        errorFactory: XTwitterStocks.GetXStockSentimentError,
      },
      options,
    );
  }

  /**
   * Trending countries
   *
   * @remarks
   * Returns the countries with the strongest aggregated X/Twitter stock discussion in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when
   *   `to` is today)
   * - `mentions`, `unique_tickers`, `total_upvotes`: volume and engagement signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the country result
   * - `trend_history`: independent daily country buzz scores, oldest to newest; length is
   *   max(requested days, 7); the live final value describes today so far and can differ from
   *   period `buzz_score`
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXTrendingCountriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXTrendingCountries(
    request: XTwitterStocks.GetXTrendingCountriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<XTrendingCountry[], XTwitterStocks.GetXTrendingCountriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/x/stocks/v1/trending/countries",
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
        success: { kind: "json", schema: s.array(s.lazy(() => xTrendingCountryInternalSchema)) },
        errorFactory: XTwitterStocks.GetXTrendingCountriesError,
      },
      options,
    );
  }

  /**
   * Trending sectors
   *
   * @remarks
   * Returns the sectors with the strongest aggregated X/Twitter stock discussion in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when
   *   `to` is today)
   * - `mentions`, `unique_tickers`, `total_upvotes`: volume and engagement signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the sector result
   * - `trend_history`: independent daily sector buzz scores, oldest to newest; length is
   *   max(requested days, 7); the live final value describes today so far and can differ from
   *   period `buzz_score`
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXTrendingSectorsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXTrendingSectors(
    request: XTwitterStocks.GetXTrendingSectorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<XTrendingSector[], XTwitterStocks.GetXTrendingSectorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/x/stocks/v1/trending/sectors",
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
        success: { kind: "json", schema: s.array(s.lazy(() => xTrendingSectorInternalSchema)) },
        errorFactory: XTwitterStocks.GetXTrendingSectorsError,
      },
      options,
    );
  }

  /**
   * Trending stocks
   *
   * @remarks
   * Returns the stocks with the strongest X/Twitter discussion activity in the selected period,
   * ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when
   *   `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `unique_tweets`, `total_upvotes`: volume and engagement signals
   * - `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the
   *   live final value describes today so far and can differ from the selected-period `buzz_score`;
   *   missing days are `0.0`
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.GetXTrendingStocksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXTrendingStocks(
    request: XTwitterStocks.GetXTrendingStocksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<XTrendingStock[], XTwitterStocks.GetXTrendingStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/x/stocks/v1/trending"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => type11Schema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => xTrendingStockInternalSchema)) },
        errorFactory: XTwitterStocks.GetXTrendingStocksError,
      },
      options,
    );
  }

  /**
   * Search stocks
   *
   * @remarks
   * Search stocks by ticker, company name or alias in the X/Twitter universe. Results prioritize
   * exact ticker matches first, then prefixes, then name/alias matches and include a compact
   * `summary` block for the last 7 UTC calendar days.
   *
   * @returns Successful Response
   *
   * @throws {@link XTwitterStocks.SearchXStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchXStocks(
    request: XTwitterStocks.SearchXStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<XSearchResponse, XTwitterStocks.SearchXStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/x/stocks/v1/search"),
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
        success: { kind: "json", schema: xSearchResponseInternalSchema },
        errorFactory: XTwitterStocks.SearchXStocksError,
      },
      options,
    );
  }
}

export namespace XTwitterStocks {
  export type CompareXStocksRequest = {
    /** Comma-separated list of ticker symbols (e.g., TSLA,NVDA,AMD) */
    tickers: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class CompareXStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Comparexstocks1", Response422Comparexstocks1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareXStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Comparexstocks1",
        decode: { kind: "json", schema: response422Comparexstocks1Schema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
    ];
  }

  export type GetXMarketSentimentRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class GetXMarketSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxmarketsentiment1", Response422Getxmarketsentiment1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXMarketSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxmarketsentiment1",
        decode: { kind: "json", schema: response422Getxmarketsentiment1Schema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetXStatsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXStatsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetXStockExplanationRequest = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
  };

  export const getXStockExplanationRequestSchema: Schema<GetXStockExplanationRequest> = s.lazySchema(() =>
    s.object<GetXStockExplanationRequest>({
      ticker: s
        .string()
        .check(
          s.pattern(
            "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
          ),
        ),
    }),
  );

  export class GetXStockExplanationError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxstockexplanation1", Response422Getxstockexplanation1>
      | Declared<"error503", unknown>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXStockExplanationError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxstockexplanation1",
        decode: { kind: "json", schema: response422Getxstockexplanation1Schema },
      },
      { on: 503, kind: "error503", decode: { kind: "json", schema: s.unknown() } },
      { on: 504, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetXStockRawMentionsRequest = {
    /** Stock ticker symbol (e.g., TSLA, $AAPL, BRK.A) */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of raw tweet rows to return @default 50 */
    limit?: number;
    /** Number of raw mention rows to skip for offset-based pagination. @default 0 */
    offset?: number;
  };

  export const getXStockRawMentionsRequestSchema: Schema<GetXStockRawMentionsRequest> = s.lazySchema(() =>
    s.object<GetXStockRawMentionsRequest>({
      ticker: s
        .string()
        .check(
          s.pattern(
            "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
          ),
        ),
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export class GetXStockRawMentionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxstockrawmentions1", Response422Getxstockrawmentions1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXStockRawMentionsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxstockrawmentions1",
        decode: { kind: "json", schema: response422Getxstockrawmentions1Schema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetXStockSentimentRequest = {
    /** Stock ticker symbol (e.g., TSLA, $AAPL, BRK.A) */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const getXStockSentimentRequestSchema: Schema<GetXStockSentimentRequest> = s.lazySchema(() =>
    s.object<GetXStockSentimentRequest>({
      ticker: s
        .string()
        .check(
          s.pattern(
            "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
          ),
        ),
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
    }),
  );

  export class GetXStockSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxstocksentiment1", Response422Getxstocksentiment1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXStockSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxstocksentiment1",
        decode: { kind: "json", schema: response422Getxstocksentiment1Schema },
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

  export type GetXTrendingCountriesRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
  };

  export const getXTrendingCountriesRequestSchema: Schema<GetXTrendingCountriesRequest> = s.lazySchema(() =>
    s.object<GetXTrendingCountriesRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export class GetXTrendingCountriesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxtrendingcountries1", Response422Getxtrendingcountries1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXTrendingCountriesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxtrendingcountries1",
        decode: { kind: "json", schema: response422Getxtrendingcountries1Schema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetXTrendingSectorsRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
  };

  export const getXTrendingSectorsRequestSchema: Schema<GetXTrendingSectorsRequest> = s.lazySchema(() =>
    s.object<GetXTrendingSectorsRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export class GetXTrendingSectorsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxtrendingsectors1", Response422Getxtrendingsectors1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXTrendingSectorsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxtrendingsectors1",
        decode: { kind: "json", schema: response422Getxtrendingsectors1Schema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetXTrendingStocksRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum stocks to return @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Filter by asset type. Omit or use 'all' for all assets. */
    type?: Type11;
  };

  export const getXTrendingStocksRequestSchema: Schema<GetXTrendingStocksRequest> = s.lazySchema(() =>
    s.object<GetXTrendingStocksRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
      type: s.optional(s.lazy(() => type11Schema)),
    }),
  );

  export class GetXTrendingStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422Getxtrendingstocks1", Response422Getxtrendingstocks1>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetXTrendingStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422Getxtrendingstocks1",
        decode: { kind: "json", schema: response422Getxtrendingstocks1Schema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type SearchXStocksRequest = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchXStocksRequestSchema: Schema<SearchXStocksRequest> = s.lazySchema(() =>
    s.object<SearchXStocksRequest>({
      q: s.string().check(s.minLength(2)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchXStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"response422Searchxstocks1", Response422Searchxstocks1>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchXStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422Searchxstocks1",
        decode: { kind: "json", schema: response422Searchxstocks1Schema },
      },
    ];
  }
}
