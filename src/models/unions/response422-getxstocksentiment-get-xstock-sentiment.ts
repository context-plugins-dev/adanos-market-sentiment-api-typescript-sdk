import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetxstocksentimentGetXStockSentiment = InvalidPeriodError | HttpValidationError;

export const response422GetxstocksentimentGetXStockSentimentSchema: Schema<Response422GetxstocksentimentGetXStockSentiment> =
  s.of<Response422GetxstocksentimentGetXStockSentiment>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
