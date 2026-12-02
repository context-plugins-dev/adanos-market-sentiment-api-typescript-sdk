import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  invalidSearchParametersErrorDetailSchema,
  type InvalidSearchParametersErrorDetail,
} from "../invalid-search-parameters-error-detail.js";

/** Structured search-parameter error or normalized-query validation message */
export type DetailAdanosMarketSentimentApiDocumentationNewsStocksApi =
  | InvalidSearchParametersErrorDetail
  | string;

export const detailAdanosMarketSentimentApiDocumentationNewsStocksApiSchema: Schema<DetailAdanosMarketSentimentApiDocumentationNewsStocksApi> =
  s.of<DetailAdanosMarketSentimentApiDocumentationNewsStocksApi>(
    s.union([s.lazy(() => invalidSearchParametersErrorDetailSchema), s.string()]),
  );
