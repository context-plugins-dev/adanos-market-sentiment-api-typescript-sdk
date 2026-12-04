import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetredditmarketsentimentGetRedditMarketSentiment =
  | InvalidPeriodError
  | HttpValidationError;

export const response422GetredditmarketsentimentGetRedditMarketSentimentSchema: Schema<Response422GetredditmarketsentimentGetRedditMarketSentiment> =
  s.of<Response422GetredditmarketsentimentGetRedditMarketSentiment>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
