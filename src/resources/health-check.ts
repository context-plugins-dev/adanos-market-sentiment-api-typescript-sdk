import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { cryptoHealthResponseSchema, type CryptoHealthResponse } from "../models/crypto-health-response.js";
import { healthResponseSchema, type HealthResponse } from "../models/health-response.js";
import {
  polymarketHealthResponseInternalSchema,
  type PolymarketHealthResponse,
} from "../models/polymarket-health-response.js";
import { rootHealthResponseSchema, type RootHealthResponse } from "../models/root-health-response.js";
import { xHealthResponseSchema, type XHealthResponse } from "../models/xhealth-response.js";
import type { Servers } from "../servers.js";

/**
 * Public status endpoints. No API key needed. Each one reports whether its platform is collecting
 * data and when it last did.
 */
export class HealthCheck {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Reddit Stocks health
   *
   * @remarks
   * Shows whether Reddit Stocks data collection is running and when it last ran. No API key needed.
   *
   * `scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`,
   * `/stock/{ticker}` or `/search`.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getHealth(options?: RequestOptions): ApiPromise<HealthResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/reddit/stocks/v1/health",
          ),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: healthResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * News health
   *
   * @remarks
   * Shows whether News data collection is running and when it last ran. No API key needed.
   *
   * `scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`,
   * `/stock/{ticker}` or `/search`.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getNewsHealth(options?: RequestOptions): ApiPromise<HealthResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/news/stocks/v1/health"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: healthResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Polymarket health
   *
   * @remarks
   * Shows whether Polymarket data collection is running and when it last ran. No API key needed.
   *
   * `scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`,
   * `/stock/{ticker}` or `/search`.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPolymarketHealth(options?: RequestOptions): ApiPromise<PolymarketHealthResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
          "/polymarket/stocks/v1/health",
        ),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: polymarketHealthResponseInternalSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Reddit Crypto health
   *
   * @remarks
   * Shows whether Reddit Crypto data collection is running and when it last ran. No API key needed.
   *
   * `scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`,
   * `/token/{symbol}` or `/search`.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRedditCryptoHealth(options?: RequestOptions): ApiPromise<CryptoHealthResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi(
            "/reddit/crypto/v1/health",
          ),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cryptoHealthResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * API health
   *
   * @remarks
   * Checks the database and data collection for every platform in one call.
   *
   * No API key needed. This check is slower than the per-platform `/health` endpoints, so poll
   * those for routine monitoring.
   *
   * @returns Successful Response
   *
   * @throws {@link HealthCheck.GetRootHealthError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRootHealth(options?: RequestOptions): ApiPromise<RootHealthResponse, HealthCheck.GetRootHealthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/health"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rootHealthResponseSchema },
        errorFactory: HealthCheck.GetRootHealthError,
      },
      options,
    );
  }

  /**
   * X/Twitter health
   *
   * @remarks
   * Shows whether X/Twitter data collection is running and when it last ran. No API key needed.
   *
   * `scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`,
   * `/stock/{ticker}` or `/search`.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getXHealth(options?: RequestOptions): ApiPromise<XHealthResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi("/x/stocks/v1/health"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: xHealthResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace HealthCheck {
  export class GetRootHealthError extends ApiError {
    declare readonly payload: Declared<"rootHealthResponse", RootHealthResponse> | Undeclared;

    static readonly errors: ErrorDecoders<GetRootHealthError> = [
      { on: 503, kind: "rootHealthResponse", decode: { kind: "json", schema: rootHealthResponseSchema } },
    ];
  }
}
