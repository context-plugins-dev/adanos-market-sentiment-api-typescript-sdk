import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
  type DetailAdanosMarketSentimentApiDocumentationNewsStocksApi,
} from "./unions/detail-adanos-market-sentiment-api-documentation-news-stocks-api.js";

/** Error response for invalid search query parameters. */
export type InvalidSearchParametersError = {
  /** Structured search-parameter error or normalized-query validation message */
  detail: DetailAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidSearchParametersErrorSchema: Schema<InvalidSearchParametersError> =
  s.object<InvalidSearchParametersError>(
    {
      detail: detailAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
    },
    { additionalProperties: s.json() },
  );
