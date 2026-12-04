import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetredditcryptotrendingGetRedditCryptoTrending =
  | InvalidPeriodError
  | HttpValidationError;

export const response422GetredditcryptotrendingGetRedditCryptoTrendingSchema: Schema<Response422GetredditcryptotrendingGetRedditCryptoTrending> =
  s.of<Response422GetredditcryptotrendingGetRedditCryptoTrending>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
