import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetnewsstocksentimentGetNewsStockSentiment = InvalidPeriodError | HttpValidationError;

export const response422GetnewsstocksentimentGetNewsStockSentimentSchema: Schema<Response422GetnewsstocksentimentGetNewsStockSentiment> =
  s.of<Response422GetnewsstocksentimentGetNewsStockSentiment>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
