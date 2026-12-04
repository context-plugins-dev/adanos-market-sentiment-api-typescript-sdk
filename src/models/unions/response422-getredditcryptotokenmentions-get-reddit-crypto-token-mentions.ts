import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions =
  | InvalidPeriodError
  | HttpValidationError;

export const response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentionsSchema: Schema<Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions> =
  s.of<Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
