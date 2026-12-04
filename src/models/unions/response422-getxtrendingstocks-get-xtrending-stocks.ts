import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetxtrendingstocksGetXTrendingStocks = InvalidPeriodError | HttpValidationError;

export const response422GetxtrendingstocksGetXTrendingStocksSchema: Schema<Response422GetxtrendingstocksGetXTrendingStocks> =
  s.of<Response422GetxtrendingstocksGetXTrendingStocks>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
