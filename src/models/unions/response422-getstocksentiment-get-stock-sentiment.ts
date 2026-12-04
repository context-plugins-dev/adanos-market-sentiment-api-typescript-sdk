import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetstocksentimentGetStockSentiment = InvalidPeriodError | HttpValidationError;

export const response422GetstocksentimentGetStockSentimentSchema: Schema<Response422GetstocksentimentGetStockSentiment> =
  s.of<Response422GetstocksentimentGetStockSentiment>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
