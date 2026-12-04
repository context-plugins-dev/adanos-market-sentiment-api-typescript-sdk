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
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import {
  newsCompareResponseInternalSchema,
  type NewsCompareResponse,
} from "../models/news-compare-response.js";
import {
  newsMarketSentimentResponseInternalSchema,
  type NewsMarketSentimentResponse,
} from "../models/news-market-sentiment-response.js";
import {
  newsRawMentionsResponseInternalSchema,
  type NewsRawMentionsResponse,
} from "../models/news-raw-mentions-response.js";
import { newsSearchResponseInternalSchema, type NewsSearchResponse } from "../models/news-search-response.js";
import { newsStatsResponseSchema, type NewsStatsResponse } from "../models/news-stats-response.js";
import { newsStockSentimentInternalSchema, type NewsStockSentiment } from "../models/news-stock-sentiment.js";
import {
  newsTrendingCountryInternalSchema,
  type NewsTrendingCountry,
} from "../models/news-trending-country.js";
import { newsTrendingSectorInternalSchema, type NewsTrendingSector } from "../models/news-trending-sector.js";
import { newsTrendingStockInternalSchema, type NewsTrendingStock } from "../models/news-trending-stock.js";
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import {
  stockExplanationResponseSchema,
  type StockExplanationResponse,
} from "../models/stock-explanation-response.js";
import {
  typeGetNewsTrendingStocksSchema,
  type TypeGetNewsTrendingStocks,
} from "../models/type-get-news-trending-stocks.js";
import { fromSchema, type From } from "../models/unions/from.js";
import {
  response422ComparenewsstocksCompareNewsStocksSchema,
  type Response422ComparenewsstocksCompareNewsStocks,
} from "../models/unions/response422-comparenewsstocks-compare-news-stocks.js";
import {
  response422GetnewsmarketsentimentGetNewsMarketSentimentSchema,
  type Response422GetnewsmarketsentimentGetNewsMarketSentiment,
} from "../models/unions/response422-getnewsmarketsentiment-get-news-market-sentiment.js";
import {
  response422GetnewsstockexplanationGetNewsStockExplanationSchema,
  type Response422GetnewsstockexplanationGetNewsStockExplanation,
} from "../models/unions/response422-getnewsstockexplanation-get-news-stock-explanation.js";
import {
  response422GetnewsstockmentionsGetNewsStockMentionsSchema,
  type Response422GetnewsstockmentionsGetNewsStockMentions,
} from "../models/unions/response422-getnewsstockmentions-get-news-stock-mentions.js";
import {
  response422GetnewsstocksentimentGetNewsStockSentimentSchema,
  type Response422GetnewsstocksentimentGetNewsStockSentiment,
} from "../models/unions/response422-getnewsstocksentiment-get-news-stock-sentiment.js";
import {
  response422GetnewstrendingcountriesGetNewsTrendingCountriesSchema,
  type Response422GetnewstrendingcountriesGetNewsTrendingCountries,
} from "../models/unions/response422-getnewstrendingcountries-get-news-trending-countries.js";
import {
  response422GetnewstrendingsectorsGetNewsTrendingSectorsSchema,
  type Response422GetnewstrendingsectorsGetNewsTrendingSectors,
} from "../models/unions/response422-getnewstrendingsectors-get-news-trending-sectors.js";
import {
  response422GetnewstrendingstocksGetNewsTrendingStocksSchema,
  type Response422GetnewstrendingstocksGetNewsTrendingStocks,
} from "../models/unions/response422-getnewstrendingstocks-get-news-trending-stocks.js";
import {
  response422SearchnewsstocksSearchNewsStocksSchema,
  type Response422SearchnewsstocksSearchNewsStocks,
} from "../models/unions/response422-searchnewsstocks-search-news-stocks.js";
import { sourceSchema, type Source } from "../models/unions/source.js";
import { toSchema, type To } from "../models/unions/to.js";
import {
  typeGetNewsTrendingStocksAnyOfSchema,
  type TypeGetNewsTrendingStocksAnyOf,
} from "../models/unions/type-get-news-trending-stocks-any-of.js";
import {
  unsupportedAssetErrorSchema,
  type UnsupportedAssetError,
} from "../models/unsupported-asset-error.js";
import type { Servers } from "../servers.js";

/**
 * Editorial/news sentiment with source breadth. Use `source` on supported endpoints to isolate a
 * publisher or canonical source id.
 */
export class NewsStocks {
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
   * Compare up to 10 companies side by side using news coverage.
   *
   * Use it for watchlists: one compact row per ticker. Results are sorted by `buzz_score`
   * descending and include `trend`, `trend_history`, `source_count`, `sentiment_score`,
   * `bullish_pct` and `bearish_pct`. `trend` is activity momentum over the current 3 UTC days vs
   * previous 3 UTC days using mentions/articles and source breadth; not price movement. For
   * `from`/`to`, anchors at `to` (or now when `to` is today). Each requested ticker gets one row.
   * Tickers without activity in the period, including unsupported ones, return zeroed metrics.
   * Unsupported tickers have no company name; use `/search` to check support.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.CompareNewsStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  compareNewsStocks(
    request: NewsStocks.CompareNewsStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<NewsCompareResponse, NewsStocks.CompareNewsStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/news/stocks/v1/compare"),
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
        success: { kind: "json", schema: newsCompareResponseInternalSchema },
        errorFactory: NewsStocks.CompareNewsStocksError,
      },
      options,
    );
  }

  /**
   * Compare stocks
   *
   * @remarks
   * Compare multiple stock tickers side by side using the news sentiment dataset and buzz model.
   *
   * Use it when you already know the tickers and want a compact ranked table instead of full detail
   * reports. Results are sorted by `buzz_score` descending and include `trend`, `trend_history`,
   * `source_count`, `sentiment_score`, `bullish_pct` and `bearish_pct`. `trend` is activity
   * momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source
   * breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    NewsCompareResponse,
    NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/compare"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "tickers", value: request.tickers, schema: s.string() },
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: newsCompareResponseInternalSchema },
        errorFactory: NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Market sentiment
   *
   * @remarks
   * Returns one reading for all stock news coverage: overall buzz, sentiment split, activity trend,
   * breadth and the `drivers` behind it, ranked by `buzz_score`.
   *
   * Here `buzz_score` compares overall stock news flow with its own trailing 90-day baseline:
   * - around `50` = normal news activity
   * - higher = broader coverage than usual
   * - lower = quieter than usual
   *
   * `trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using
   * mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or
   * now when `to` is today).
   *
   * Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsMarketSentimentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsMarketSentiment(
    request: NewsStocks.GetNewsMarketSentimentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/news/stocks/v1/market-sentiment",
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
        success: { kind: "json", schema: newsMarketSentimentResponseInternalSchema },
        errorFactory: NewsStocks.GetNewsMarketSentimentError,
      },
      options,
    );
  }

  /**
   * Market Sentiment
   *
   * @remarks
   * Returns the service-level News market sentiment snapshot across all tracked stocks when you
   * want a single News-wide market state instead of per-ticker rankings. It includes service-wide
   * buzz, sentiment split, activity trend, breadth metrics and the top drivers by current
   * `buzz_score`.
   *
   * `buzz_score` here means relative News market heat, not pure bullishness. It measures how hot
   * overall stock news flow is versus News' own trailing 90-day baseline:
   * - around `50` = normal news activity
   * - higher = broader coverage than usual
   * - lower = quieter than usual
   *
   * `trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using
   * mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or
   * now when `to` is today).
   *
   * Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    NewsMarketSentimentResponse,
    NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/market-sentiment"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: newsMarketSentimentResponseInternalSchema },
        errorFactory:
          NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Dataset statistics
   *
   * @remarks
   * Returns high-level coverage statistics for the news stocks dataset.
   *
   * Includes:
   * - total mention rows stored
   * - distinct tickers with news data
   * - today's UTC mention and distinct ticker counts
   * - total supported tickers in the reference universe
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsStatsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStats(options?: RequestOptions): ApiPromise<NewsStatsResponse, NewsStocks.GetNewsStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/news/stocks/v1/stats"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: newsStatsResponseSchema },
        errorFactory: NewsStocks.GetNewsStatsError,
      },
      options,
    );
  }

  /**
   * AI explanation
   *
   * @remarks
   * Returns an AI-generated explanation for why a stock is trending in the news dataset, anchored
   * to article evidence.
   *
   * **Includes:**
   * - `explanation`: 1-2 sentence summary of why the stock is trending
   * - `cached`: whether this was served from cache
   * - `generated_at`: when the explanation was generated
   * - `model`: the language model that wrote the explanation
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsStockExplanationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStockExplanation(
    request: NewsStocks.GetNewsStockExplanationRequest,
    options?: RequestOptions,
  ): ApiPromise<StockExplanationResponse, NewsStocks.GetNewsStockExplanationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/news/stocks/v1/stock/{ticker}/explain",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stockExplanationResponseSchema },
        errorFactory: NewsStocks.GetNewsStockExplanationError,
      },
      options,
    );
  }

  /**
   * AI explanation
   *
   * @remarks
   * Returns an AI-generated explanation for why a stock is trending in the news dataset, anchored
   * to article evidence.
   *
   * **Includes:**
   * - `explanation`: 1-2 sentence summary of why the stock is trending
   * - `cached`: whether this was served from cache
   * - `generated_at`: when the explanation was generated
   * - `model`: which LLM model generated the explanation
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsStockExplanation1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStockExplanation1(
    request: NewsStocks.GetNewsStockExplanation1Request,
    options?: RequestOptions,
  ): ApiPromise<StockExplanationResponse, NewsStocks.GetNewsStockExplanation1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/stock/{ticker}/explain"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stockExplanationResponseSchema },
        errorFactory: NewsStocks.GetNewsStockExplanation1Error,
      },
      options,
    );
  }

  /**
   * Raw mentions
   *
   * @remarks
   * Returns raw news mention rows for a specific stock ticker within the live raw-data retention
   * window. **Professional account required.** Free and Hobby accounts cannot use this endpoint.
   *
   * **Use this endpoint when you need:**
   * - article-level snippets
   * - original timestamps
   * - source attribution for raw rows
   *
   * **Notes:**
   * - Use `from` and `to` for explicit UTC date windows
   * - Results are ordered newest first and support deterministic `offset` + `limit` pagination
   * - supported tickers with no rows return `200` with `results=[]`
   * - unsupported tickers return `404`, regardless of the requested window or offset
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsStockMentionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStockMentions(
    request: NewsStocks.GetNewsStockMentionsRequest,
    options?: RequestOptions,
  ): ApiPromise<NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/news/stocks/v1/stock/{ticker}/mentions",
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
        success: { kind: "json", schema: newsRawMentionsResponseInternalSchema },
        errorFactory: NewsStocks.GetNewsStockMentionsError,
      },
      options,
    );
  }

  /**
   * Raw Mentions
   *
   * @remarks
   * Returns raw news mention rows for a specific stock ticker within the live raw-data retention
   * window. **Professional account required.** Free and Hobby accounts cannot use this endpoint.
   *
   * **Use this endpoint when you need:**
   * - article-level snippets
   * - original timestamps
   * - source attribution for raw rows
   *
   * **Notes:**
   * - Use `from` and `to` for explicit UTC date windows
   * - Results are ordered newest first and support deterministic `offset` + `limit` pagination
   * - empty result sets return `200` with `results=[]`
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    NewsRawMentionsResponse,
    NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/stock/{ticker}/mentions",
          ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: newsRawMentionsResponseInternalSchema },
        errorFactory: NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Stock sentiment
   *
   * @remarks
   * Returns the news report for one stock ticker.
   *
   * **Includes:**
   * - `buzz_score`: normalized news activity score for the selected period
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `source_count`: coverage volume and source breadth signals
   * - `daily_trend`: daily news activity and sentiment values
   * - `top_mentions`: representative recent articles from the selected period, with source
   *   attribution
   * - `top_sources`: top source contributors by mention count
   *
   * Returns `200` with `found: false` when the ticker is supported but this service has no
   * qualifying data in the requested window. Returns `404` only when the ticker is unsupported.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsStockSentimentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStockSentiment(
    request: NewsStocks.GetNewsStockSentimentRequest,
    options?: RequestOptions,
  ): ApiPromise<NewsStockSentiment, NewsStocks.GetNewsStockSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/news/stocks/v1/stock/{ticker}",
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
        success: { kind: "json", schema: newsStockSentimentInternalSchema },
        errorFactory: NewsStocks.GetNewsStockSentimentError,
      },
      options,
    );
  }

  /**
   * Stock Sentiment
   *
   * @remarks
   * Return the detailed news sentiment report for one stock ticker.
   *
   * **Includes:**
   * - `buzz_score`: normalized news activity score for the selected period
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `source_count`: coverage volume and source breadth signals
   * - `daily_trend`: daily news activity and sentiment values
   * - `top_mentions`: representative recent articles from the selected period, with source
   *   attribution
   * - `top_sources`: top source contributors by mention count
   *
   * Returns `200` with `found: false` when the ticker is supported but this service has no
   * qualifying data in the requested window. Returns `404` only when the ticker is unsupported.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    NewsStockSentiment,
    NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/stock/{ticker}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: newsStockSentimentInternalSchema },
        errorFactory: NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Trending countries
   *
   * @remarks
   * Returns the countries with the strongest aggregated news coverage activity in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the country result
   *
   * Use `source` only when you want the ranking filtered to one publisher or source family.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsTrendingCountriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsTrendingCountries(
    request: NewsStocks.GetNewsTrendingCountriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/news/stocks/v1/trending/countries",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "source", value: request.source, schema: s.optional(s.lazy(() => sourceSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => newsTrendingCountryInternalSchema)) },
        errorFactory: NewsStocks.GetNewsTrendingCountriesError,
      },
      options,
    );
  }

  /**
   * Trending countries
   *
   * @remarks
   * Returns the countries with the strongest aggregated news coverage activity in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the country result
   *
   * Use `source` only when you want the ranking filtered to one publisher or source family.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    NewsTrendingCountry[],
    NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/trending/countries"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "source", value: request.source, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => newsTrendingCountryInternalSchema)) },
        errorFactory:
          NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Trending sectors
   *
   * @remarks
   * Returns the sectors with the strongest aggregated news coverage activity in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the sector result
   *
   * Use `source` only when you want the ranking filtered to one publisher or source family.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsTrendingSectorsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsTrendingSectors(
    request: NewsStocks.GetNewsTrendingSectorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/news/stocks/v1/trending/sectors",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "source", value: request.source, schema: s.optional(s.lazy(() => sourceSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => newsTrendingSectorInternalSchema)) },
        errorFactory: NewsStocks.GetNewsTrendingSectorsError,
      },
      options,
    );
  }

  /**
   * Trending sectors
   *
   * @remarks
   * Returns the sectors with the strongest aggregated news coverage activity in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the sector result
   *
   * Use `source` only when you want the ranking filtered to one publisher or source family.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    NewsTrendingSector[],
    NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/trending/sectors"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "source", value: request.source, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => newsTrendingSectorInternalSchema)) },
        errorFactory:
          NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Trending stocks
   *
   * @remarks
   * Returns the stocks with the strongest news coverage activity in the selected period, ranked by
   * `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `source_count`: coverage volume and source breadth signals
   * - `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the
   *   live final value describes today so far and can differ from the selected-period `buzz_score`;
   *   missing days are `0.0`
   *
   * Use `source` only when you want the ranking filtered to one publisher or source family.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.GetNewsTrendingStocksError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsTrendingStocks(
    request: NewsStocks.GetNewsTrendingStocksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/news/stocks/v1/trending",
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
            schema: s.optional(s.lazy(() => typeGetNewsTrendingStocksAnyOfSchema)),
          },
          { name: "source", value: request.source, schema: s.optional(s.lazy(() => sourceSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => newsTrendingStockInternalSchema)) },
        errorFactory: NewsStocks.GetNewsTrendingStocksError,
      },
      options,
    );
  }

  /**
   * Trending stocks
   *
   * @remarks
   * Returns the stocks with the strongest news coverage activity in the selected period, ranked by
   * `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using
   *   mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to`
   *   (or now when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `source_count`: coverage volume and source breadth signals
   * - `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the
   *   live final value describes today so far and can differ from the selected-period `buzz_score`;
   *   missing days are `0.0`
   *
   * Use `source` only when you want the ranking filtered to one publisher or source family.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(
    request: NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    NewsTrendingStock[],
    NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/trending"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          {
            name: "type",
            value: request.type,
            schema: s.optional(s.lazy(() => typeGetNewsTrendingStocksSchema)),
          },
          { name: "source", value: request.source, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => newsTrendingStockInternalSchema)) },
        errorFactory: NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError,
      },
      options,
    );
  }

  /**
   * Search stocks
   *
   * @remarks
   * Search stocks by ticker, company name or alias in the News universe. Results prioritize exact
   * ticker matches first, then prefixes, then name/alias matches and include a compact `summary`
   * block for the last 7 UTC calendar days.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.SearchNewsStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchNewsStocks(
    request: NewsStocks.SearchNewsStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<NewsSearchResponse, NewsStocks.SearchNewsStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/news/stocks/v1/search"),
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
        success: { kind: "json", schema: newsSearchResponseInternalSchema },
        errorFactory: NewsStocks.SearchNewsStocksError,
      },
      options,
    );
  }

  /**
   * Search stocks
   *
   * @remarks
   * Search stocks by ticker, company name or alias in the News universe. Results prioritize exact
   * ticker matches first, then prefixes, then name/alias matches and include a compact `summary`
   * block for the last 7 UTC calendar days.
   *
   * @returns Successful Response
   *
   * @throws {@link NewsStocks.SearchNewsStocks1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchNewsStocks1(
    request: NewsStocks.SearchNewsStocks1Request,
    options?: RequestOptions,
  ): ApiPromise<NewsSearchResponse, NewsStocks.SearchNewsStocks1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/search"),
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
        success: { kind: "json", schema: newsSearchResponseInternalSchema },
        errorFactory: NewsStocks.SearchNewsStocks1Error,
      },
      options,
    );
  }
}

export namespace NewsStocks {
  export type CompareNewsStocksRequest = {
    /**
     * Comma-separated News tickers. News company key: 1-32 ASCII letters/digits with an optional
     * documented venue suffix, case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes
     * (BRK.A, BRK.B, BRK-B), hyphens, ampersands, cashtags and unknown suffixes return 422. A
     * documented suffix resolves only if assigned to that issuer; other well-formed keys return 404
     * on individual endpoints. One issuer is one time series; ETFs stay separate issuers. Venue
     * suffixes: .AE, .AS, .AT, .AX, .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA,
     * .HE, .HK, .HM, .IC, .IR, .IS, .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE,
     * .NS, .NZ, .OL, .PA, .PR, .PS, .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T,
     * .TA, .TO, .TW, .TWO, .V, .VI, .VN, .WA. Unknown keys, ambiguous keys and known companies
     * without activity return zero-activity entries; Compare does not distinguish these states.
     */
    tickers: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const compareNewsStocksRequestSchema: Schema<CompareNewsStocksRequest> = s.lazySchema(() =>
    s.object<CompareNewsStocksRequest>({
      tickers: s.string().check(s.maxLength(512)),
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
    }),
  );

  export class CompareNewsStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422ComparenewsstocksCompareNewsStocks",
          Response422ComparenewsstocksCompareNewsStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareNewsStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422ComparenewsstocksCompareNewsStocks",
        decode: { kind: "json", schema: response422ComparenewsstocksCompareNewsStocksSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
    ];
  }

  export type CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Comma-separated list of ticker symbols (e.g., TSLA,NVDA,AMD) */
    tickers: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
  };

  export const compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        tickers: s.string().check(s.maxLength(200)),
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
      }),
    );

  export class CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422ComparenewsstocksCompareNewsStocks",
          Response422ComparenewsstocksCompareNewsStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422ComparenewsstocksCompareNewsStocks",
          decode: { kind: "json", schema: response422ComparenewsstocksCompareNewsStocksSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
      ];
  }

  export type GetNewsMarketSentimentRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class GetNewsMarketSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsmarketsentimentGetNewsMarketSentiment",
          Response422GetnewsmarketsentimentGetNewsMarketSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsMarketSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewsmarketsentimentGetNewsMarketSentiment",
        decode: { kind: "json", schema: response422GetnewsmarketsentimentGetNewsMarketSentimentSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
  };

  export const getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
      }),
    );

  export class GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsmarketsentimentGetNewsMarketSentiment",
          Response422GetnewsmarketsentimentGetNewsMarketSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422GetnewsmarketsentimentGetNewsMarketSentiment",
          decode: { kind: "json", schema: response422GetnewsmarketsentimentGetNewsMarketSentimentSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      ];
  }

  export class GetNewsStatsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"httpValidationError", HttpValidationError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStatsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetNewsStockExplanationRequest = {
    /**
     * News company key: 1-32 ASCII letters/digits with an optional documented venue suffix,
     * case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens,
     * ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if
     * assigned to that issuer; other well-formed keys return 404 on individual endpoints. One
     * issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX,
     * .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS,
     * .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS,
     * .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI,
     * .VN, .WA.
     */
    ticker: string;
  };

  export const getNewsStockExplanationRequestSchema: Schema<GetNewsStockExplanationRequest> = s.lazySchema(
    () =>
      s.object<GetNewsStockExplanationRequest>({
        ticker: s
          .string()
          .check(
            s.pattern(
              "^(?=[A-Za-z0-9.]{1,32}$)[A-Za-z0-9]+(?:\\.(?:[Aa][Ee]|[Aa][Ss]|[Aa][Tt]|[Aa][Xx]|[Bb][Aa]|[Bb][Dd]|[Bb][Kk]|[Bb][Oo]|[Bb][Rr]|[Cc][Aa]|[Cc][Ll]|[Cc][Nn]|[Cc][Oo]|[Dd][Ee]|[Dd][Uu]|[Ff]|[Hh][Aa]|[Hh][Ee]|[Hh][Kk]|[Hh][Mm]|[Ii][Cc]|[Ii][Rr]|[Ii][Ss]|[Jj][Kk]|[Jj][Oo]|[Kk][Ll]|[Kk][Qq]|[Kk][Ss]|[Kk][Ww]|[Ll]|[Ll][Ss]|[Mm][Cc]|[Mm][Ii]|[Mm][Uu]|[Mm][Xx]|[Nn][Ee]|[Nn][Ss]|[Nn][Zz]|[Oo][Ll]|[Pp][Aa]|[Pp][Rr]|[Pp][Ss]|[Qq][Aa]|[Rr][Oo]|[Ss][Aa]|[Ss][Aa][Uu]|[Ss][Gg]|[Ss][Ii]|[Ss][Nn]|[Ss][Ss]|[Ss][Tt]|[Ss][Ww]|[Ss][Zz]|[Tt]|[Tt][Aa]|[Tt][Oo]|[Tt][Ww]|[Tt][Ww][Oo]|[Vv]|[Vv][Ii]|[Vv][Nn]|[Ww][Aa]))?$(?![\\s\\S])",
            ),
          ),
      }),
  );

  export class GetNewsStockExplanationError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsstockexplanationGetNewsStockExplanation",
          Response422GetnewsstockexplanationGetNewsStockExplanation
        >
      | Declared<"error503", unknown>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStockExplanationError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewsstockexplanationGetNewsStockExplanation",
        decode: { kind: "json", schema: response422GetnewsstockexplanationGetNewsStockExplanationSchema },
      },
      { on: 503, kind: "error503", decode: { kind: "json", schema: s.unknown() } },
      { on: 504, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetNewsStockExplanation1Request = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
  };

  export const getNewsStockExplanation1RequestSchema: Schema<GetNewsStockExplanation1Request> = s.lazySchema(
    () =>
      s.object<GetNewsStockExplanation1Request>({
        ticker: s
          .string()
          .check(
            s.pattern(
              "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
            ),
          ),
      }),
  );

  export class GetNewsStockExplanation1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsstockexplanationGetNewsStockExplanation",
          Response422GetnewsstockexplanationGetNewsStockExplanation
        >
      | Declared<"error503", unknown>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStockExplanation1Error> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewsstockexplanationGetNewsStockExplanation",
        decode: { kind: "json", schema: response422GetnewsstockexplanationGetNewsStockExplanationSchema },
      },
      { on: 503, kind: "error503", decode: { kind: "json", schema: s.unknown() } },
      { on: 504, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetNewsStockMentionsRequest = {
    /**
     * News company key: 1-32 ASCII letters/digits with an optional documented venue suffix,
     * case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens,
     * ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if
     * assigned to that issuer; other well-formed keys return 404 on individual endpoints. One
     * issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX,
     * .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS,
     * .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS,
     * .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI,
     * .VN, .WA.
     */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of raw mentions to return @default 50 */
    limit?: number;
    /** Number of raw mention rows to skip for offset-based pagination. @default 0 */
    offset?: number;
  };

  export const getNewsStockMentionsRequestSchema: Schema<GetNewsStockMentionsRequest> = s.lazySchema(() =>
    s.object<GetNewsStockMentionsRequest>({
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

  export class GetNewsStockMentionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsstockmentionsGetNewsStockMentions",
          Response422GetnewsstockmentionsGetNewsStockMentions
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStockMentionsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewsstockmentionsGetNewsStockMentions",
        decode: { kind: "json", schema: response422GetnewsstockmentionsGetNewsStockMentionsSchema },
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

  export type GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
    /** Maximum number of raw mentions to return @default 50 */
    limit?: number;
    /** Number of raw mention rows to skip for offset-based pagination. @default 0 */
    offset?: number;
  };

  export const getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        ticker: s
          .string()
          .check(
            s.pattern(
              "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
            ),
          ),
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
      }),
    );

  export class GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsstockmentionsGetNewsStockMentions",
          Response422GetnewsstockmentionsGetNewsStockMentions
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422GetnewsstockmentionsGetNewsStockMentions",
          decode: { kind: "json", schema: response422GetnewsstockmentionsGetNewsStockMentionsSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      ];
  }

  export type GetNewsStockSentimentRequest = {
    /**
     * News company key: 1-32 ASCII letters/digits with an optional documented venue suffix,
     * case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens,
     * ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if
     * assigned to that issuer; other well-formed keys return 404 on individual endpoints. One
     * issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX,
     * .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS,
     * .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS,
     * .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI,
     * .VN, .WA.
     */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const getNewsStockSentimentRequestSchema: Schema<GetNewsStockSentimentRequest> = s.lazySchema(() =>
    s.object<GetNewsStockSentimentRequest>({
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

  export class GetNewsStockSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsstocksentimentGetNewsStockSentiment",
          Response422GetnewsstocksentimentGetNewsStockSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStockSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewsstocksentimentGetNewsStockSentiment",
        decode: { kind: "json", schema: response422GetnewsstocksentimentGetNewsStockSentimentSchema },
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

  export type GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
  };

  export const getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        ticker: s
          .string()
          .check(
            s.pattern(
              "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
            ),
          ),
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
      }),
    );

  export class GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewsstocksentimentGetNewsStockSentiment",
          Response422GetnewsstocksentimentGetNewsStockSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422GetnewsstocksentimentGetNewsStockSentiment",
          decode: { kind: "json", schema: response422GetnewsstocksentimentGetNewsStockSentimentSchema },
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

  export type GetNewsTrendingCountriesRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Optional source filter (strict canonical source id or known alias) */
    source?: Source;
  };

  export const getNewsTrendingCountriesRequestSchema: Schema<GetNewsTrendingCountriesRequest> = s.lazySchema(
    () =>
      s.object<GetNewsTrendingCountriesRequest>({
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        source: s.optional(s.lazy(() => sourceSchema)),
      }),
  );

  export class GetNewsTrendingCountriesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewstrendingcountriesGetNewsTrendingCountries",
          Response422GetnewstrendingcountriesGetNewsTrendingCountries
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsTrendingCountriesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewstrendingcountriesGetNewsTrendingCountries",
        decode: { kind: "json", schema: response422GetnewstrendingcountriesGetNewsTrendingCountriesSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Optional source filter (strict canonical source id or known alias) */
    source?: string;
  };

  export const getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        source: s.optional(s.string()),
      }),
    );

  export class GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewstrendingcountriesGetNewsTrendingCountries",
          Response422GetnewstrendingcountriesGetNewsTrendingCountries
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422GetnewstrendingcountriesGetNewsTrendingCountries",
          decode: { kind: "json", schema: response422GetnewstrendingcountriesGetNewsTrendingCountriesSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type GetNewsTrendingSectorsRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Optional source filter (strict canonical source id or known alias) */
    source?: Source;
  };

  export const getNewsTrendingSectorsRequestSchema: Schema<GetNewsTrendingSectorsRequest> = s.lazySchema(() =>
    s.object<GetNewsTrendingSectorsRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
      source: s.optional(s.lazy(() => sourceSchema)),
    }),
  );

  export class GetNewsTrendingSectorsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewstrendingsectorsGetNewsTrendingSectors",
          Response422GetnewstrendingsectorsGetNewsTrendingSectors
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsTrendingSectorsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewstrendingsectorsGetNewsTrendingSectors",
        decode: { kind: "json", schema: response422GetnewstrendingsectorsGetNewsTrendingSectorsSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Optional source filter (strict canonical source id or known alias) */
    source?: string;
  };

  export const getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        source: s.optional(s.string()),
      }),
    );

  export class GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewstrendingsectorsGetNewsTrendingSectors",
          Response422GetnewstrendingsectorsGetNewsTrendingSectors
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422GetnewstrendingsectorsGetNewsTrendingSectors",
          decode: { kind: "json", schema: response422GetnewstrendingsectorsGetNewsTrendingSectorsSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type GetNewsTrendingStocksRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Filter by asset type. Omit or use 'all' for all assets. */
    type?: TypeGetNewsTrendingStocksAnyOf;
    /** Optional source filter (strict canonical source id or known alias) */
    source?: Source;
  };

  export const getNewsTrendingStocksRequestSchema: Schema<GetNewsTrendingStocksRequest> = s.lazySchema(() =>
    s.object<GetNewsTrendingStocksRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
      type: s.optional(s.lazy(() => typeGetNewsTrendingStocksAnyOfSchema)),
      source: s.optional(s.lazy(() => sourceSchema)),
    }),
  );

  export class GetNewsTrendingStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewstrendingstocksGetNewsTrendingStocks",
          Response422GetnewstrendingstocksGetNewsTrendingStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsTrendingStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetnewstrendingstocksGetNewsTrendingStocks",
        decode: { kind: "json", schema: response422GetnewstrendingstocksGetNewsTrendingStocksSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: string;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: string;
    /**
     * Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date
     * windows.
     *
     * @deprecated
     */
    days?: number;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Filter by asset type. Omit or use 'all' for all assets. */
    type?: TypeGetNewsTrendingStocks;
    /** Optional source filter (strict canonical source id or known alias) */
    source?: string;
  };

  export const getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequestSchema: Schema<GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest> =
    s.lazySchema(() =>
      s.object<GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest>({
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        type: s.optional(s.lazy(() => typeGetNewsTrendingStocksSchema)),
        source: s.optional(s.string()),
      }),
    );

  export class GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetnewstrendingstocksGetNewsTrendingStocks",
          Response422GetnewstrendingstocksGetNewsTrendingStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError> =
      [
        { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
        {
          on: 403,
          kind: "historicalLimitError",
          decode: { kind: "json", schema: historicalLimitErrorSchema },
        },
        { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
        {
          on: 422,
          kind: "response422GetnewstrendingstocksGetNewsTrendingStocks",
          decode: { kind: "json", schema: response422GetnewstrendingstocksGetNewsTrendingStocksSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type SearchNewsStocksRequest = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchNewsStocksRequestSchema: Schema<SearchNewsStocksRequest> = s.lazySchema(() =>
    s.object<SearchNewsStocksRequest>({
      q: s.string().check(s.minLength(2), s.maxLength(100)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchNewsStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"response422SearchnewsstocksSearchNewsStocks", Response422SearchnewsstocksSearchNewsStocks>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchNewsStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422SearchnewsstocksSearchNewsStocks",
        decode: { kind: "json", schema: response422SearchnewsstocksSearchNewsStocksSchema },
      },
    ];
  }

  export type SearchNewsStocks1Request = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchNewsStocks1RequestSchema: Schema<SearchNewsStocks1Request> = s.lazySchema(() =>
    s.object<SearchNewsStocks1Request>({
      q: s.string().check(s.minLength(2), s.maxLength(100)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchNewsStocks1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"response422SearchnewsstocksSearchNewsStocks", Response422SearchnewsstocksSearchNewsStocks>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchNewsStocks1Error> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422SearchnewsstocksSearchNewsStocks",
        decode: { kind: "json", schema: response422SearchnewsstocksSearchNewsStocksSchema },
      },
    ];
  }
}
