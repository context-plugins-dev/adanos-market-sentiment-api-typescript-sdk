import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import {
  invalidSearchParametersErrorSchema,
  type InvalidSearchParametersError,
} from "../invalid-search-parameters-error.js";

export type Response422SearchxstocksSearchXStocks = InvalidSearchParametersError | HttpValidationError;

export const response422SearchxstocksSearchXStocksSchema: Schema<Response422SearchxstocksSearchXStocks> =
  s.of<Response422SearchxstocksSearchXStocks>(
    s.union([s.lazy(() => invalidSearchParametersErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
