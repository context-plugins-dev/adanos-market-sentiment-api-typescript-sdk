import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { compareLimitErrorSchema, type CompareLimitError } from "../models/compare-limit-error.js";
import {
  cryptoCompareResponseInternalSchema,
  type CryptoCompareResponse,
} from "../models/crypto-compare-response.js";
import {
  cryptoMarketSentimentResponseInternalSchema,
  type CryptoMarketSentimentResponse,
} from "../models/crypto-market-sentiment-response.js";
import {
  cryptoRawMentionsResponseInternalSchema,
  type CryptoRawMentionsResponse,
} from "../models/crypto-raw-mentions-response.js";
import {
  cryptoSearchResponseInternalSchema,
  type CryptoSearchResponse,
} from "../models/crypto-search-response.js";
import { cryptoStatsResponseSchema, type CryptoStatsResponse } from "../models/crypto-stats-response.js";
import {
  cryptoTokenSentimentInternalSchema,
  type CryptoTokenSentiment,
} from "../models/crypto-token-sentiment.js";
import {
  cryptoTrendingTokenInternalSchema,
  type CryptoTrendingToken,
} from "../models/crypto-trending-token.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { historicalLimitErrorSchema, type HistoricalLimitError } from "../models/historical-limit-error.js";
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import { fromSchema, type From } from "../models/unions/from.js";
import {
  response422CompareredditcryptotokensCompareRedditCryptoTokensSchema,
  type Response422CompareredditcryptotokensCompareRedditCryptoTokens,
} from "../models/unions/response422-compareredditcryptotokens-compare-reddit-crypto-tokens.js";
import {
  response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentimentSchema,
  type Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment,
} from "../models/unions/response422-getredditcryptomarketsentiment-get-reddit-crypto-market-sentiment.js";
import {
  response422GetredditcryptotokenGetRedditCryptoTokenSchema,
  type Response422GetredditcryptotokenGetRedditCryptoToken,
} from "../models/unions/response422-getredditcryptotoken-get-reddit-crypto-token.js";
import {
  response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentionsSchema,
  type Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions,
} from "../models/unions/response422-getredditcryptotokenmentions-get-reddit-crypto-token-mentions.js";
import {
  response422GetredditcryptotrendingGetRedditCryptoTrendingSchema,
  type Response422GetredditcryptotrendingGetRedditCryptoTrending,
} from "../models/unions/response422-getredditcryptotrending-get-reddit-crypto-trending.js";
import {
  response422SearchredditcryptoSearchRedditCryptoSchema,
  type Response422SearchredditcryptoSearchRedditCrypto,
} from "../models/unions/response422-searchredditcrypto-search-reddit-crypto.js";
import { toSchema, type To } from "../models/unions/to.js";
import {
  unsupportedAssetErrorSchema,
  type UnsupportedAssetError,
} from "../models/unsupported-asset-error.js";
import type { Servers } from "../servers.js";

/**
 * Token discussion from posts and comments in crypto subreddits. It mirrors Reddit Stocks, with
 * `/token/{symbol}` in place of `/stock/{ticker}` and without the sector, country and AI
 * explanation endpoints.
 */
export class RedditCrypto {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Compare tokens
   *
   * @remarks
   * Compare up to 10 crypto symbols side by side over the same UTC calendar-day period.
   *
   * Use it for watchlists: one compact row per symbol. Results are sorted by `buzz_score`
   * descending and include attributed `mentions`, `trend`, `trend_history`, `unique_posts`,
   * `subreddit_count`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`. `trend`
   * is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today). Each requested symbol gets one row. Symbols without activity in the period,
   * including unsupported ones, return zeroed metrics. Unsupported symbols have no name; use
   * `/search` to check support.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditCrypto.CompareRedditCryptoTokensError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  compareRedditCryptoTokens(
    request: RedditCrypto.CompareRedditCryptoTokensRequest,
    options?: RequestOptions,
  ): ApiPromise<CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/reddit/crypto/v1/compare",
          ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "symbols", value: request.symbols, schema: s.string() },
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cryptoCompareResponseInternalSchema },
        errorFactory: RedditCrypto.CompareRedditCryptoTokensError,
      },
      options,
    );
  }

  /**
   * Compare tokens
   *
   * @remarks
   * Compare up to 10 crypto symbols side by side over the same UTC calendar-day period.
   *
   * Use it when you already know the symbols and want a compact ranked table instead of full detail
   * reports. Results are sorted by `buzz_score` descending and include attributed `mentions`,
   * `trend`, `trend_history`, `unique_posts`, `subreddit_count`, `sentiment_score`, `bullish_pct`,
   * `bearish_pct` and `total_upvotes`. `trend` is activity momentum over the current 3 UTC days vs
   * previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For
   * `from`/`to`, anchors at `to` (or now when `to` is today).
   *
   * @returns Successful Response
   *
   * @throws {@link
   * RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi(
    request: RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CryptoCompareResponse,
    RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/compare"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "symbols", value: request.symbols, schema: s.string() },
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cryptoCompareResponseInternalSchema },
        errorFactory:
          RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError,
      },
      options,
    );
  }

  /**
   * Market sentiment
   *
   * @remarks
   * Returns one reading for all Reddit crypto discussion: overall buzz, sentiment split, activity
   * trend, breadth and the `drivers` behind it, ranked by `buzz_score`.
   *
   * Here `buzz_score` compares overall Reddit crypto discussion with its own trailing 90-day
   * baseline:
   * - around `50` = normal Reddit crypto activity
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
   * @throws {@link RedditCrypto.GetRedditCryptoMarketSentimentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoMarketSentiment(
    request: RedditCrypto.GetRedditCryptoMarketSentimentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/crypto/v1/market-sentiment",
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
        success: { kind: "json", schema: cryptoMarketSentimentResponseInternalSchema },
        errorFactory: RedditCrypto.GetRedditCryptoMarketSentimentError,
      },
      options,
    );
  }

  /**
   * Market Sentiment
   *
   * @remarks
   * Returns the service-level Reddit Crypto market sentiment snapshot across all tracked assets
   * when you want a single Reddit-Crypto-wide market state instead of per-asset rankings. It
   * includes service-wide buzz, sentiment split, activity trend, breadth metrics and the top
   * drivers by current `buzz_score`.
   *
   * `buzz_score` here means relative Reddit Crypto market heat, not pure bullishness. It measures
   * how hot overall Reddit crypto discussion is versus Reddit Crypto's own trailing 90-day
   * baseline:
   * - around `50` = normal Reddit crypto activity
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
   * @throws {@link
   * RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi(
    request: RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CryptoMarketSentimentResponse,
    RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError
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
        success: { kind: "json", schema: cryptoMarketSentimentResponseInternalSchema },
        errorFactory:
          RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError,
      },
      options,
    );
  }

  /**
   * Dataset statistics
   *
   * @remarks
   * Returns high-level Reddit Crypto dataset coverage metrics.
   *
   * Includes:
   * - total mention rows stored
   * - number of distinct tracked symbols with data, exposed as `unique_tokens`
   * - today's UTC mention and distinct symbol counts, exposed as `unique_tokens_today`
   * - number of supported symbols, exposed as `supported_tokens`
   *
   * @returns Successful Response
   *
   * @throws {@link RedditCrypto.GetRedditCryptoStatsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoStats(
    options?: RequestOptions,
  ): ApiPromise<CryptoStatsResponse, RedditCrypto.GetRedditCryptoStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/reddit/crypto/v1/stats"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cryptoStatsResponseSchema },
        errorFactory: RedditCrypto.GetRedditCryptoStatsError,
      },
      options,
    );
  }

  /**
   * Token sentiment
   *
   * @remarks
   * Returns the Reddit report for one crypto symbol.
   *
   * **Includes:**
   * - `buzz_score`: normalized Reddit activity score for the selected period
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   *   when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and
   *   engagement signals, including inherited thread-context mentions
   * - `daily_trend`: daily Reddit activity and sentiment values
   * - `top_mentions`: representative high-engagement Reddit posts or comments from the selected
   *   period
   *
   * Returns `200` with `found: false` when the symbol is supported but this service has no
   * qualifying data in the requested window. Returns `404` only when the symbol is unsupported.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditCrypto.GetRedditCryptoTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoToken(
    request: RedditCrypto.GetRedditCryptoTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/crypto/v1/token/{symbol}",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.lazy(() => fromSchema)) },
          { name: "to", value: request.to, schema: s.optional(s.lazy(() => toSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cryptoTokenSentimentInternalSchema },
        errorFactory: RedditCrypto.GetRedditCryptoTokenError,
      },
      options,
    );
  }

  /**
   * Raw mentions
   *
   * @remarks
   * Returns raw Reddit mention rows for a specific crypto symbol within the live raw-data retention
   * window. **Professional account required.** Free and Hobby accounts cannot use this endpoint.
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
   * @throws {@link RedditCrypto.GetRedditCryptoTokenMentionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoTokenMentions(
    request: RedditCrypto.GetRedditCryptoTokenMentionsRequest,
    options?: RequestOptions,
  ): ApiPromise<CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/crypto/v1/token/{symbol}/mentions",
        ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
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
        success: { kind: "json", schema: cryptoRawMentionsResponseInternalSchema },
        errorFactory: RedditCrypto.GetRedditCryptoTokenMentionsError,
      },
      options,
    );
  }

  /**
   * Raw Mentions
   *
   * @remarks
   * Returns raw Reddit mention rows for a specific crypto symbol within the live raw-data retention
   * window. **Professional account required.** Free and Hobby accounts cannot use this endpoint.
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
   * @throws {@link
   * RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(
    request: RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CryptoRawMentionsResponse,
    RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/token/{symbol}/mentions",
          ),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: cryptoRawMentionsResponseInternalSchema },
        errorFactory:
          RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError,
      },
      options,
    );
  }

  /**
   * Token Sentiment
   *
   * @remarks
   * Returns the detailed Reddit report for one crypto symbol.
   *
   * **Includes:**
   * - `buzz_score`: normalized Reddit activity score for the selected period
   * - `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions,
   *   upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now
   *   when `to` is today)
   * - `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
   * - `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and
   *   engagement signals, including inherited thread-context mentions
   * - `daily_trend`: daily Reddit activity and sentiment values
   * - `top_mentions`: representative high-engagement Reddit posts or comments from the selected
   *   period
   *
   * Returns `200` with `found: false` when the symbol is supported but this service has no
   * qualifying data in the requested window. Returns `404` only when the symbol is unsupported.
   *
   * @returns Successful Response
   *
   * @throws {@link
   * RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi(
    request: RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CryptoTokenSentiment,
    RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/token/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.dateOnly()) },
          { name: "to", value: request.to, schema: s.optional(s.dateOnly()) },
          { name: "days", value: request.days, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cryptoTokenSentimentInternalSchema },
        errorFactory:
          RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError,
      },
      options,
    );
  }

  /**
   * Trending tokens
   *
   * @remarks
   * Returns the crypto assets with the strongest Reddit discussion activity in the selected period,
   * ranked by `buzz_score`.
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
   * @throws {@link RedditCrypto.GetRedditCryptoTrendingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoTrending(
    request: RedditCrypto.GetRedditCryptoTrendingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/reddit/crypto/v1/trending",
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
        success: { kind: "json", schema: s.array(s.lazy(() => cryptoTrendingTokenInternalSchema)) },
        errorFactory: RedditCrypto.GetRedditCryptoTrendingError,
      },
      options,
    );
  }

  /**
   * Trending tokens
   *
   * @remarks
   * Returns the crypto assets with the strongest Reddit discussion activity in the selected period,
   * ranked by `buzz_score`.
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
   * @throws {@link
   * RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi(
    request: RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CryptoTrendingToken[],
    RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError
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
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => cryptoTrendingTokenInternalSchema)) },
        errorFactory:
          RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError,
      },
      options,
    );
  }

  /**
   * Search tokens
   *
   * @remarks
   * Search known crypto assets by symbol, name or alias. Results prioritize exact symbol matches
   * first, then prefixes, then name/alias matches and include a compact `summary` block for the
   * last 7 UTC calendar days. Summary `mentions` includes inherited thread-context mentions.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditCrypto.SearchRedditCryptoError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchRedditCrypto(
    request: RedditCrypto.SearchRedditCryptoRequest,
    options?: RequestOptions,
  ): ApiPromise<CryptoSearchResponse, RedditCrypto.SearchRedditCryptoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/reddit/crypto/v1/search",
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
        success: { kind: "json", schema: cryptoSearchResponseInternalSchema },
        errorFactory: RedditCrypto.SearchRedditCryptoError,
      },
      options,
    );
  }

  /**
   * Search tokens
   *
   * @remarks
   * Search known crypto assets by symbol, name or alias. Results prioritize exact symbol matches
   * first, then prefixes, then name/alias matches and include a compact `summary` block for the
   * last 7 UTC calendar days. Summary `mentions` includes inherited thread-context mentions.
   *
   * @returns Successful Response
   *
   * @throws {@link RedditCrypto.SearchRedditCrypto1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  searchRedditCrypto1(
    request: RedditCrypto.SearchRedditCrypto1Request,
    options?: RequestOptions,
  ): ApiPromise<CryptoSearchResponse, RedditCrypto.SearchRedditCrypto1Error> {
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
        success: { kind: "json", schema: cryptoSearchResponseInternalSchema },
        errorFactory: RedditCrypto.SearchRedditCrypto1Error,
      },
      options,
    );
  }
}

export namespace RedditCrypto {
  export type CompareRedditCryptoTokensRequest = {
    /** Comma-separated symbols (e.g., BTC,ETH,SOL) */
    symbols: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class CompareRedditCryptoTokensError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422CompareredditcryptotokensCompareRedditCryptoTokens",
          Response422CompareredditcryptotokensCompareRedditCryptoTokens
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareRedditCryptoTokensError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422CompareredditcryptotokensCompareRedditCryptoTokens",
        decode: { kind: "json", schema: response422CompareredditcryptotokensCompareRedditCryptoTokensSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
    ];
  }

  export type CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {
    /** Comma-separated symbols (e.g., BTC,ETH,SOL) */
    symbols: string;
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

  export const compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequestSchema: Schema<CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest> =
    s.lazySchema(() =>
      s.object<CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest>({
        symbols: s.string(),
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
      }),
    );

  export class CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422CompareredditcryptotokensCompareRedditCryptoTokens",
          Response422CompareredditcryptotokensCompareRedditCryptoTokens
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"compareLimitError", CompareLimitError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError> =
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
          kind: "response422CompareredditcryptotokensCompareRedditCryptoTokens",
          decode: {
            kind: "json",
            schema: response422CompareredditcryptotokensCompareRedditCryptoTokensSchema,
          },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 400, kind: "compareLimitError", decode: { kind: "json", schema: compareLimitErrorSchema } },
      ];
  }

  export type GetRedditCryptoMarketSentimentRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export class GetRedditCryptoMarketSentimentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment",
          Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoMarketSentimentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment",
        decode: {
          kind: "json",
          schema: response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentimentSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {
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

  export const getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequestSchema: Schema<GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest> =
    s.lazySchema(() =>
      s.object<GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest>({
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
      }),
    );

  export class GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment",
          Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError> =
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
          kind: "response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment",
          decode: {
            kind: "json",
            schema: response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentimentSchema,
          },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      ];
  }

  export class GetRedditCryptoStatsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoStatsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRedditCryptoTokenRequest = {
    /** Crypto symbol (e.g., BTC, $ETH, SOL) */
    symbol: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
  };

  export const getRedditCryptoTokenRequestSchema: Schema<GetRedditCryptoTokenRequest> = s.lazySchema(() =>
    s.object<GetRedditCryptoTokenRequest>({
      symbol: s.string().check(s.pattern("^\\$?[A-Za-z0-9]{1,20}$")),
      from: s.optional(s.lazy(() => fromSchema)),
      to: s.optional(s.lazy(() => toSchema)),
    }),
  );

  export class GetRedditCryptoTokenError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptotokenGetRedditCryptoToken",
          Response422GetredditcryptotokenGetRedditCryptoToken
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoTokenError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetredditcryptotokenGetRedditCryptoToken",
        decode: { kind: "json", schema: response422GetredditcryptotokenGetRedditCryptoTokenSchema },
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

  export type GetRedditCryptoTokenMentionsRequest = {
    /** Crypto symbol (e.g., BTC, $ETH, SOL) */
    symbol: string;
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum number of raw mentions to return @default 50 */
    limit?: number;
    /** Number of raw mention rows to skip for offset-based pagination. @default 0 */
    offset?: number;
    /**
     * Include inherited thread-context mentions in addition to direct symbol matches
     *
     * @default false
     */
    includeInherited?: boolean;
  };

  export const getRedditCryptoTokenMentionsRequestSchema: Schema<GetRedditCryptoTokenMentionsRequest> =
    s.lazySchema(() =>
      s.object<GetRedditCryptoTokenMentionsRequest>({
        symbol: s.string().check(s.pattern("^\\$?[A-Za-z0-9]{1,20}$")),
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        includeInherited: s.defaulted(s.boolean(), false),
      }),
    );

  export class GetRedditCryptoTokenMentionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions",
          Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoTokenMentionsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions",
        decode: {
          kind: "json",
          schema: response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentionsSchema,
        },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {
    /** Crypto symbol (e.g., BTC, $ETH, SOL) */
    symbol: string;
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
    /**
     * Include inherited thread-context mentions in addition to direct symbol matches
     *
     * @default false
     */
    includeInherited?: boolean;
  };

  export const getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequestSchema: Schema<GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest> =
    s.lazySchema(() =>
      s.object<GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest>({
        symbol: s.string().check(s.pattern("^\\$?[A-Za-z0-9]{1,20}$")),
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        includeInherited: s.defaulted(s.boolean(), false),
      }),
    );

  export class GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions",
          Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError> =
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
          kind: "response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions",
          decode: {
            kind: "json",
            schema: response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentionsSchema,
          },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      ];
  }

  export type GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {
    /** Crypto symbol (e.g., BTC, $ETH, SOL) */
    symbol: string;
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

  export const getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequestSchema: Schema<GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest> =
    s.lazySchema(() =>
      s.object<GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest>({
        symbol: s.string().check(s.pattern("^\\$?[A-Za-z0-9]{1,20}$")),
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
      }),
    );

  export class GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptotokenGetRedditCryptoToken",
          Response422GetredditcryptotokenGetRedditCryptoToken
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"unsupportedAssetError", UnsupportedAssetError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError> =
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
          kind: "response422GetredditcryptotokenGetRedditCryptoToken",
          decode: { kind: "json", schema: response422GetredditcryptotokenGetRedditCryptoTokenSchema },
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

  export type GetRedditCryptoTrendingRequest = {
    /** Start date in YYYY-MM-DD. Inclusive UTC date. */
    from?: From;
    /** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
    to?: To;
    /** Maximum tokens to return @default 20 */
    limit?: number;
    /** Pagination offset @default 0 */
    offset?: number;
  };

  export const getRedditCryptoTrendingRequestSchema: Schema<GetRedditCryptoTrendingRequest> = s.lazySchema(
    () =>
      s.object<GetRedditCryptoTrendingRequest>({
        from: s.optional(s.lazy(() => fromSchema)),
        to: s.optional(s.lazy(() => toSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
      }),
  );

  export class GetRedditCryptoTrendingError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptotrendingGetRedditCryptoTrending",
          Response422GetredditcryptotrendingGetRedditCryptoTrending
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoTrendingError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "historicalLimitError", decode: { kind: "json", schema: historicalLimitErrorSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      {
        on: 422,
        kind: "response422GetredditcryptotrendingGetRedditCryptoTrending",
        decode: { kind: "json", schema: response422GetredditcryptotrendingGetRedditCryptoTrendingSchema },
      },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest = {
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
    /** Maximum tokens to return @default 20 */
    limit?: number;
    /** Pagination offset @default 0 */
    offset?: number;
  };

  export const getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequestSchema: Schema<GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest> =
    s.lazySchema(() =>
      s.object<GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest>({
        from: s.optional(s.dateOnly()),
        to: s.optional(s.dateOnly()),
        days: s.optional(s.int().check(s.gte(1), s.lte(365))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
      }),
    );

  export class GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"historicalLimitError", HistoricalLimitError>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<
          "response422GetredditcryptotrendingGetRedditCryptoTrending",
          Response422GetredditcryptotrendingGetRedditCryptoTrending
        >
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"error404", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError> =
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
          kind: "response422GetredditcryptotrendingGetRedditCryptoTrending",
          decode: { kind: "json", schema: response422GetredditcryptotrendingGetRedditCryptoTrendingSchema },
        },
        { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type SearchRedditCryptoRequest = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchRedditCryptoRequestSchema: Schema<SearchRedditCryptoRequest> = s.lazySchema(() =>
    s.object<SearchRedditCryptoRequest>({
      q: s.string().check(s.minLength(2)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchRedditCryptoError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<
          "response422SearchredditcryptoSearchRedditCrypto",
          Response422SearchredditcryptoSearchRedditCrypto
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRedditCryptoError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422SearchredditcryptoSearchRedditCrypto",
        decode: { kind: "json", schema: response422SearchredditcryptoSearchRedditCryptoSchema },
      },
    ];
  }

  export type SearchRedditCrypto1Request = {
    /** Search query (minimum 2 non-$ characters after trimming) */
    q: string;
    /** Maximum number of results to return @default 20 */
    limit?: number;
  };

  export const searchRedditCrypto1RequestSchema: Schema<SearchRedditCrypto1Request> = s.lazySchema(() =>
    s.object<SearchRedditCrypto1Request>({
      q: s.string().check(s.minLength(2)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class SearchRedditCrypto1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<
          "response422SearchredditcryptoSearchRedditCrypto",
          Response422SearchredditcryptoSearchRedditCrypto
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRedditCrypto1Error> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 504, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      {
        on: 422,
        kind: "response422SearchredditcryptoSearchRedditCrypto",
        decode: { kind: "json", schema: response422SearchredditcryptoSearchRedditCryptoSchema },
      },
    ];
  }
}
