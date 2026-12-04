import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GettrendingstocksGetTrendingStocks = InvalidPeriodError | HttpValidationError;

export const response422GettrendingstocksGetTrendingStocksSchema: Schema<Response422GettrendingstocksGetTrendingStocks> =
  s.of<Response422GettrendingstocksGetTrendingStocks>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
