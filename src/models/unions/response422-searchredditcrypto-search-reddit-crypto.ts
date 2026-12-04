import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import {
  invalidSearchParametersErrorSchema,
  type InvalidSearchParametersError,
} from "../invalid-search-parameters-error.js";

export type Response422SearchredditcryptoSearchRedditCrypto =
  | InvalidSearchParametersError
  | HttpValidationError;

export const response422SearchredditcryptoSearchRedditCryptoSchema: Schema<Response422SearchredditcryptoSearchRedditCrypto> =
  s.of<Response422SearchredditcryptoSearchRedditCrypto>(
    s.union([s.lazy(() => invalidSearchParametersErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
