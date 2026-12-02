import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422Getredditcryptotrending1 = InvalidPeriodError | HttpValidationError;

export const response422Getredditcryptotrending1Schema: Schema<Response422Getredditcryptotrending1> =
  s.of<Response422Getredditcryptotrending1>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
