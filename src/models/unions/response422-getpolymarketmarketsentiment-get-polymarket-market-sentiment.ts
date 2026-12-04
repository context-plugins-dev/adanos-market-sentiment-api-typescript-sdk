import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment =
  | InvalidPeriodError
  | HttpValidationError;

export const response422GetpolymarketmarketsentimentGetPolymarketMarketSentimentSchema: Schema<Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment> =
  s.of<Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
