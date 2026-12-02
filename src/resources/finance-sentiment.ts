import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import {
  sentimentAnalyzeRequestInternalSchema,
  type SentimentAnalyzeRequest,
} from "../models/sentiment-analyze-request.js";
import {
  sentimentAnalyzeResponseInternalSchema,
  type SentimentAnalyzeResponse,
} from "../models/sentiment-analyze-response.js";
import type { Servers } from "../servers.js";

/**
 * Scores the sentiment of financial text you send, such as a headline or a sentence about a
 * company. Uses Adanos News Sentiment 5.5. Professional plan.
 */
export class FinanceSentiment {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Analyze finance sentiment
   *
   * @remarks
   * **Professional account required.** Free and Hobby accounts cannot use this endpoint.
   *
   * Analyze a single financial or trading text using the Adanos finance-tuned sentiment engine.
   *
   * @returns Successful Response
   *
   * @throws {@link FinanceSentiment.AnalyzeSentimentTextError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  analyzeSentimentText(
    request: FinanceSentiment.AnalyzeSentimentTextRequest,
    options?: RequestOptions,
  ): ApiPromise<SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentTextError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/analyze"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: sentimentAnalyzeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: sentimentAnalyzeResponseInternalSchema },
        errorFactory: FinanceSentiment.AnalyzeSentimentTextError,
      },
      options,
    );
  }

  /**
   * Analyze finance sentiment
   *
   * @remarks
   * **Professional account required.** Free and Hobby accounts cannot use this endpoint.
   *
   * Returns the sentiment of one financial text, such as a news headline or a sentence about a
   * company. Pass `target` (for example `Apple` or `AAPL`) to get the sentiment for that company.
   * Scored by Adanos News Sentiment 5.5, our own model built for financial news.
   *
   * @returns Successful Response
   *
   * @throws {@link FinanceSentiment.AnalyzeSentimentText1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdanosMarketSentimentApiError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  analyzeSentimentText1(
    request: FinanceSentiment.AnalyzeSentimentText1Request,
    options?: RequestOptions,
  ): ApiPromise<SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentText1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sentiment/v1/analyze"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: sentimentAnalyzeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: sentimentAnalyzeResponseInternalSchema },
        errorFactory: FinanceSentiment.AnalyzeSentimentText1Error,
      },
      options,
    );
  }
}

export namespace FinanceSentiment {
  export type AnalyzeSentimentTextRequest = {
    body: SentimentAnalyzeRequest;
  };

  export class AnalyzeSentimentTextError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"error503", unknown>
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error403", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyzeSentimentTextError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "error503", decode: { kind: "json", schema: s.unknown() } },
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type AnalyzeSentimentText1Request = {
    body: SentimentAnalyzeRequest;
  };

  export class AnalyzeSentimentText1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"error503", unknown>
      | Declared<"httpValidationError", HttpValidationError>
      | Declared<"error403", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyzeSentimentText1Error> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 503, kind: "error503", decode: { kind: "json", schema: s.unknown() } },
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
