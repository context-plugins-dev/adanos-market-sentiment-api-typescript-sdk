import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
  type DetailAdanosMarketSentimentApiDocumentationNewsStocksApi,
} from "./unions/detail-adanos-market-sentiment-api-documentation-news-stocks-api.js";

export type Response422Searchnewsstocks = {
  /** Structured search-parameter error or normalized-query validation message */
  detail?: DetailAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const response422SearchnewsstocksSchema: Schema<Response422Searchnewsstocks> =
  s.object<Response422Searchnewsstocks>(
    {
      detail: s.optional(s.lazy(() => detailAdanosMarketSentimentApiDocumentationNewsStocksApiSchema)),
    },
    { additionalProperties: s.json() },
  );
