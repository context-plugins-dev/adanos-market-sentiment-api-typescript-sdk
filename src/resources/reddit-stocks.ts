import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { compareLimitErrorSchema, type CompareLimitError } from "../models/compare-limit-error.js";
import { compareResponseInternalSchema, type CompareResponse } from "../models/compare-response.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { historicalLimitErrorSchema, type HistoricalLimitError } from "../models/historical-limit-error.js";
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import {
  redditMarketSentimentResponseInternalSchema,
  type RedditMarketSentimentResponse,
} from "../models/reddit-market-sentiment-response.js";
import {
  redditRawMentionsResponseInternalSchema,
  type RedditRawMentionsResponse,
} from "../models/reddit-raw-mentions-response.js";
import { redditStatsResponseSchema, type RedditStatsResponse } from "../models/reddit-stats-response.js";
import { searchResponseInternalSchema, type SearchResponse } from "../models/search-response.js";
import {
  stockExplanationResponseSchema,
  type StockExplanationResponse,
} from "../models/stock-explanation-response.js";
import { stockSentimentInternalSchema, type StockSentiment } from "../models/stock-sentiment.js";
import { trendingCountryInternalSchema, type TrendingCountry } from "../models/trending-country.js";
import { trendingSectorInternalSchema, type TrendingSector } from "../models/trending-sector.js";
import { trendingStockInternalSchema, type TrendingStock } from "../models/trending-stock.js";
import { fromSchema, type From } from "../models/unions/from.js";
import {
  response422ComparestocksCompareStocksSchema,
  type Response422ComparestocksCompareStocks,
} from "../models/unions/response422-comparestocks-compare-stocks.js";
import {
  response422GetredditmarketsentimentGetRedditMarketSentimentSchema,
  type Response422GetredditmarketsentimentGetRedditMarketSentiment,
} from "../models/unions/response422-getredditmarketsentiment-get-reddit-market-sentiment.js";
import {
  response422GetstockexplanationGetStockExplanationSchema,
  type Response422GetstockexplanationGetStockExplanation,
} from "../models/unions/response422-getstockexplanation-get-stock-explanation.js";
import {
  response422GetstockrawmentionsGetStockRawMentionsSchema,
  type Response422GetstockrawmentionsGetStockRawMentions,
} from "../models/unions/response422-getstockrawmentions-get-stock-raw-mentions.js";
import {
  response422GetstocksentimentGetStockSentimentSchema,
  type Response422GetstocksentimentGetStockSentiment,
} from "../models/unions/response422-getstocksentiment-get-stock-sentiment.js";
import {
  response422GettrendingcountriesGetTrendingCountriesSchema,
  type Response422GettrendingcountriesGetTrendingCountries,
} from "../models/unions/response422-gettrendingcountries-get-trending-countries.js";
import {
  response422GettrendingsectorsGetTrendingSectorsSchema,
  type Response422GettrendingsectorsGetTrendingSectors,
} from "../models/unions/response422-gettrendingsectors-get-trending-sectors.js";
import {
  response422GettrendingstocksGetTrendingStocksSchema,
  type Response422GettrendingstocksGetTrendingStocks,
} from "../models/unions/response422-gettrendingstocks-get-trending-stocks.js";
import {
  response422SearchstocksSearchStocksSchema,
  type Response422SearchstocksSearchStocks,
} from "../models/unions/response422-searchstocks-search-stocks.js";
import { toSchema, type To } from "../models/unions/to.js";
import {
  typeGetTrendingStocksSchema,
  type TypeGetTrendingStocks,
} from "../models/unions/type-get-trending-stocks.js";
import {
  unsupportedAssetErrorSchema,
  type UnsupportedAssetError,
} from "../models/unsupported-asset-error.js";
import type { Servers } from "../servers.js";

/**
 * Stock discussion from posts and comments in investing subreddits. A reply without a ticker
 * inherits the ticker of its thread. Start with `/trending`, then open `/stock/{ticker}` or track a
 * watchlist with `/compare`.
 */
export class RedditStocks {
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
   * Compare up to 10 stock or ETF tickers side by side over the same UTC calendar-day period.
   *
   * Results are sorted by `buzz_score` descending and return the same core analytics used by
   * `/trending`: `buzz_score`, `trend`, `trend_history`, `mentions`, `unique_posts`,
   * `subreddit_count`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`. `trend`
   * is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   *
   * Each requested ticker gets one row. Tickers without activity in the period, including
   * unsupported ones, return zeroed metrics. Unsupported tickers have no company name; use
   * `/search` to check support.
   *
   * `mentions` includes inherited thread-context mentions. Use raw `/mentions` without
   * `include_inherited` for explicit-only rows.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.CompareStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  compareStocks(
    request: RedditStocks.CompareStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<CompareResponse, RedditStocks.CompareStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/reddit/stocks/v1/compare",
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
        success: { kind: "json", schema: compareResponseInternalSchema },
        errorFactory: RedditStocks.CompareStocksError,
      },
      options,
    );
  }

  /**
   * Market sentiment
   *
   * @remarks
   * Returns one reading for all Reddit stock discussion: overall buzz, sentiment split, activity
   * trend, breadth and the `drivers` behind it, ranked by `buzz_score`.
   *
   * Here `buzz_score` compares overall Reddit stock activity with its own trailing 90-day baseline:
   * - around `50` = normal Reddit market activity
   * - higher = more active than usual
   * - lower = quieter than usual
   *
   * `trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   * upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   * when `to` is today).
   *
   * Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.
   *
   * `mentions` includes inherited thread-context mentions. Use raw `/mentions` without
   * `include_inherited` for explicit-only rows.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetRedditMarketSentimentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditMarketSentiment(
    request: RedditStocks.GetRedditMarketSentimentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RedditMarketSentimentResponse, RedditStocks.GetRedditMarketSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/market-sentiment",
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
        success: { kind: "json", schema: redditMarketSentimentResponseInternalSchema },
        errorFactory: RedditStocks.GetRedditMarketSentimentError,
      },
      options,
    );
  }

  /**
   * Dataset statistics
   *
   * @remarks
   * Returns high-level Reddit stock dataset coverage metrics for questions like:
   * - how many stock mention rows are stored
   * - how many distinct tickers currently have Reddit data
   * - how many mention rows and distinct tickers are present today (UTC)
   * - how many supported tickers exist in the reference universe
   *
   * Today's counters start at 00:00 UTC and include post, comment and inherited thread-context
   * mentions.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetStatsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStats(options?: RequestOptions): ApiPromise<RedditStatsResponse, RedditStocks.GetStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/reddit/stocks/v1/stats"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: redditStatsResponseSchema },
        errorFactory: RedditStocks.GetStatsError,
      },
      options,
    );
  }

  /**
   * AI explanation
   *
   * @remarks
   * Returns an AI-generated explanation for why a stock is trending on Reddit, based on recent
   * mention data and sentiment. Explanations are cached for 6 hours.
   *
   * **Includes:**
   * - `explanation`: 1-2 sentence summary of why the stock is trending
   * - `cached`: whether this was served from cache
   * - `generated_at`: when the explanation was generated
   * - `model`: the language model that wrote the explanation
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetStockExplanationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStockExplanation(
    request: RedditStocks.GetStockExplanationRequest,
    options?: RequestOptions,
  ): ApiPromise<StockExplanationResponse, RedditStocks.GetStockExplanationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/stock/{ticker}/explain",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stockExplanationResponseSchema },
        errorFactory: RedditStocks.GetStockExplanationError,
      },
      options,
    );
  }

  /**
   * Raw mentions
   *
   * @remarks
   * Returns raw mention rows for a specific stock ticker within the live raw-data retention window.
   * **Professional account required.** Free and Hobby accounts cannot use this endpoint.
   *
   * **Use this endpoint when you need:**
   * - post/comment-level snippets
   * - original timestamps
   * - inherited-context filtering
   *
   * **Notes:**
   * - Use `from` and `to` for explicit UTC date windows
   * - Results are ordered newest first and support deterministic `offset` + `limit` pagination
   * - `include_inherited=false` by default
   * - empty result sets return `200` with `results=[]`
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetStockRawMentionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStockRawMentions(
    request: RedditStocks.GetStockRawMentionsRequest,
    options?: RequestOptions,
  ): ApiPromise<RedditRawMentionsResponse, RedditStocks.GetStockRawMentionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/stock/{ticker}/mentions",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "ticker", value: request.ticker, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          {
            name: "include_inherited",
            value: request.includeInherited,
            schema: s.defaulted(s.boolean(), false),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: redditRawMentionsResponseInternalSchema },
        errorFactory: RedditStocks.GetStockRawMentionsError,
      },
      options,
    );
  }

  /**
   * Stock sentiment
   *
   * @remarks
   * Returns the Reddit report for one stock ticker.
   *
   * **Includes:**
   * - `buzz_score`: normalized Reddit activity score for the selected period
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   *   when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`, `positive_count`, `negative_count`,
   *   `neutral_count`: directional sentiment signals
   * - `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and
   *   engagement signals, including inherited thread-context mentions
   * - `daily_trend`: daily Reddit activity and sentiment values
   * - `top_mentions`: top explicit Reddit mentions from the selected period, ranked by upvotes
   * - `top_subreddits`: top subreddit contributors by attributed mention count
   *
   * Use raw `/mentions` without `include_inherited` for explicit-only rows.
   *
   * Returns `200` with `found: false` when the ticker is supported but this service has no
   * qualifying data in the requested window. Returns `404` only when the ticker is unsupported.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetStockSentimentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStockSentiment(
    request: RedditStocks.GetStockSentimentRequest,
    options?: RequestOptions,
  ): ApiPromise<StockSentiment, RedditStocks.GetStockSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/stock/{ticker}",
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
        success: { kind: "json", schema: stockSentimentInternalSchema },
        errorFactory: RedditStocks.GetStockSentimentError,
      },
      options,
    );
  }

  /**
   * Trending countries
   *
   * @remarks
   * Returns the countries with the strongest aggregated Reddit stock discussion in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   *   when `to` is today)
   * - `mentions`, `unique_tickers`, `subreddit_count`, `total_upvotes`: attributed volume and
   *   engagement signals, including inherited thread-context mentions
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the country result
   * - `trend_history`: independent daily country buzz scores, oldest to newest; length is
   *   max(requested days, 7); the live final value describes today so far and can differ from
   *   period `buzz_score`
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetTrendingCountriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTrendingCountries(
    request: RedditStocks.GetTrendingCountriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrendingCountry[], RedditStocks.GetTrendingCountriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/trending/countries",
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
        success: { kind: "json", schema: s.array(s.lazy(() => trendingCountryInternalSchema)) },
        errorFactory: RedditStocks.GetTrendingCountriesError,
      },
      options,
    );
  }

  /**
   * Trending sectors
   *
   * @remarks
   * Returns the sectors with the strongest aggregated Reddit stock discussion in the selected
   * period, ranked by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   *   when `to` is today)
   * - `mentions`, `unique_tickers`, `subreddit_count`, `total_upvotes`: attributed volume and
   *   engagement signals, including inherited thread-context mentions
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `top_tickers`: up to 5 tickers driving the sector result
   * - `trend_history`: independent daily sector buzz scores, oldest to newest; length is
   *   max(requested days, 7); the live final value describes today so far and can differ from
   *   period `buzz_score`
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetTrendingSectorsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTrendingSectors(
    request: RedditStocks.GetTrendingSectorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrendingSector[], RedditStocks.GetTrendingSectorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/trending/sectors",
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
        success: { kind: "json", schema: s.array(s.lazy(() => trendingSectorInternalSchema)) },
        errorFactory: RedditStocks.GetTrendingSectorsError,
      },
      options,
    );
  }

  /**
   * Trending stocks
   *
   * @remarks
   * Returns the Reddit stocks with the strongest discussion activity in the selected period, ranked
   * by `buzz_score`.
   *
   * **Includes:**
   * - `buzz_score`: normalized 0-100 activity score used for ranking
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   *   when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and
   *   engagement signals, including inherited thread-context mentions
   * - `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the
   *   live final value describes today so far and can differ from the selected-period `buzz_score`;
   *   missing days are `0.0`
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.GetTrendingStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTrendingStocks(
    request: RedditStocks.GetTrendingStocksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrendingStock[], RedditStocks.GetTrendingStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/stocks/v1/trending",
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
            schema: s.optional(s.lazy(() => typeGetTrendingStocksSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => trendingStockInternalSchema)) },
        errorFactory: RedditStocks.GetTrendingStocksError,
      },
      options,
    );
  }

  /**
   * Search stocks
   *
   * @remarks
   * Search stocks by ticker, company name or alias. Results prioritize match relevance first (exact
   * ticker matches, then prefixes, then name/alias matches) and include a compact summary block for
   * the last 7 UTC calendar days. Summary mentions include inherited thread-context mentions; use
   * raw /mentions without include_inherited for explicit-only rows.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditStocks.SearchStocksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchStocks(
    request: RedditStocks.SearchStocksRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchResponse, RedditStocks.SearchStocksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/reddit/stocks/v1/search",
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
        success: { kind: "json", schema: searchResponseInternalSchema },
        errorFactory: RedditStocks.SearchStocksError,
      },
      options,
    );
  }
}

export namespace RedditStocks {
  export type CompareStocksRequest = {
    /** Comma-separated list of ticker symbols (e.g., TSLA,NVDA,AMD) */
    tickers: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class CompareStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"response422ComparestocksCompareStocks", Response422ComparestocksCompareStocks>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422ComparestocksCompareStocks",
        decode: { kind: "json", schema: response422ComparestocksCompareStocksSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
    ];
  }

  export type GetRedditMarketSentimentRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class GetRedditMarketSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditmarketsentimentGetRedditMarketSentiment",
          Response422GetredditmarketsentimentGetRedditMarketSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditMarketSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetredditmarketsentimentGetRedditMarketSentiment",
        decode: { kind: "json", schema: response422GetredditmarketsentimentGetRedditMarketSentimentSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export class GetStatsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStatsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetStockExplanationRequest = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
  };

  export const getStockExplanationRequestSchema: Schema<GetStockExplanationRequest> = s.lazySchema(() =>
    s.object<GetStockExplanationRequest>({
      ticker: s
        .string()
        .check(
          s.pattern(
            "^\\$?(?:[A-Za-z0-9]{1,8}[.-][A-Za-z]|[A-Za-z0-9]{0}[A-Za-z][A-Za-z0-9]{0,9}|[A-Za-z0-9]{1}[A-Za-z][A-Za-z0-9]{0,8}|[A-Za-z0-9]{2}[A-Za-z][A-Za-z0-9]{0,7}|[A-Za-z0-9]{3}[A-Za-z][A-Za-z0-9]{0,6}|[A-Za-z0-9]{4}[A-Za-z][A-Za-z0-9]{0,5}|[A-Za-z0-9]{5}[A-Za-z][A-Za-z0-9]{0,4}|[A-Za-z0-9]{6}[A-Za-z][A-Za-z0-9]{0,3}|[A-Za-z0-9]{7}[A-Za-z][A-Za-z0-9]{0,2}|[A-Za-z0-9]{8}[A-Za-z][A-Za-z0-9]{0,1}|[A-Za-z0-9]{9}[A-Za-z][A-Za-z0-9]{0,0}|[0-9]{3,10})$",
          ),
        ),
    }),
  );

  export class GetStockExplanationError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetstockexplanationGetStockExplanation",
          Response422GetstockexplanationGetStockExplanation
        >
      | Declared<"error503", unknown>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStockExplanationError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetstockexplanationGetStockExplanation",
        decode: { kind: "json", schema: response422GetstockexplanationGetStockExplanationSchema },
      },
      { on: 503, kind: "error503", decode: { kind: "json", schema: s.unknown() } },
      { on: 504, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetStockRawMentionsRequest = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of raw mention rows to return @default 50 */
    limit?: number;
    /** Number of raw mention rows to skip for offset-based pagination. @default 0 */
    offset?: number;
    /**
     * Include thread-context inherited mentions in addition to direct ticker mentions
     *
     * @default false
     */
    includeInherited?: boolean;
  };

  export const getStockRawMentionsRequestSchema: Schema<GetStockRawMentionsRequest> = s.lazySchema(() =>
    s.object<GetStockRawMentionsRequest>({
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
      includeInherited: s.defaulted(s.boolean(), false),
    }),
  );

  export class GetStockRawMentionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetstockrawmentionsGetStockRawMentions",
          Response422GetstockrawmentionsGetStockRawMentions
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStockRawMentionsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetstockrawmentionsGetStockRawMentions",
        decode: { kind: "json", schema: response422GetstockrawmentionsGetStockRawMentionsSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetStockSentimentRequest = {
    /** Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) */
    ticker: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const getStockSentimentRequestSchema: Schema<GetStockSentimentRequest> = s.lazySchema(() =>
    s.object<GetStockSentimentRequest>({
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

  export class GetStockSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetstocksentimentGetStockSentiment",
          Response422GetstocksentimentGetStockSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStockSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetstocksentimentGetStockSentiment",
        decode: { kind: "json", schema: response422GetstocksentimentGetStockSentimentSchema },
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

  export type GetTrendingCountriesRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
  };

  export const getTrendingCountriesRequestSchema: Schema<GetTrendingCountriesRequest> = s.lazySchema(() =>
    s.object<GetTrendingCountriesRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export class GetTrendingCountriesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GettrendingcountriesGetTrendingCountries",
          Response422GettrendingcountriesGetTrendingCountries
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrendingCountriesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GettrendingcountriesGetTrendingCountries",
        decode: { kind: "json", schema: response422GettrendingcountriesGetTrendingCountriesSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetTrendingSectorsRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
  };

  export const getTrendingSectorsRequestSchema: Schema<GetTrendingSectorsRequest> = s.lazySchema(() =>
    s.object<GetTrendingSectorsRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export class GetTrendingSectorsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GettrendingsectorsGetTrendingSectors",
          Response422GettrendingsectorsGetTrendingSectors
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrendingSectorsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GettrendingsectorsGetTrendingSectors",
        decode: { kind: "json", schema: response422GettrendingsectorsGetTrendingSectorsSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetTrendingStocksRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of results @default 20 */
    limit?: number;
    /** Number of items to skip for pagination @default 0 */
    offset?: number;
    /** Filter by asset type. Omit or use 'all' for all assets. */
    type?: TypeGetTrendingStocks;
  };

  export const getTrendingStocksRequestSchema: Schema<GetTrendingStocksRequest> = s.lazySchema(() =>
    s.object<GetTrendingStocksRequest>({
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
      type: s.optional(s.lazy(() => typeGetTrendingStocksSchema)),
    }),
  );

  export class GetTrendingStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GettrendingstocksGetTrendingStocks",
          Response422GettrendingstocksGetTrendingStocks
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrendingStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GettrendingstocksGetTrendingStocks",
        decode: { kind: "json", schema: response422GettrendingstocksGetTrendingStocksSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type SearchStocksRequest = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchStocksRequestSchema: Schema<SearchStocksRequest> = s.lazySchema(() =>
    s.object<SearchStocksRequest>({
      q: s.string().check(s.minLength(2)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchStocksError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"response422SearchstocksSearchStocks", Response422SearchstocksSearchStocks>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchStocksError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422SearchstocksSearchStocks",
        decode: { kind: "json", schema: response422SearchstocksSearchStocksSchema },
      },
    ];
  }
}
