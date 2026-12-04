import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import {
  invalidSearchParametersErrorSchema,
  type InvalidSearchParametersError,
} from "../invalid-search-parameters-error.js";

export type Response422SearchpolymarketstocksSearchPolymarketStocks =
  | InvalidSearchParametersError
  | HttpValidationError;

export const response422SearchpolymarketstocksSearchPolymarketStocksSchema: Schema<Response422SearchpolymarketstocksSearchPolymarketStocks> =
  s.of<Response422SearchpolymarketstocksSearchPolymarketStocks>(
    s.union([s.lazy(() => invalidSearchParametersErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
