import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422Getredditmarketsentiment1 = InvalidPeriodError | HttpValidationError;

export const response422Getredditmarketsentiment1Schema: Schema<Response422Getredditmarketsentiment1> =
  s.of<Response422Getredditmarketsentiment1>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
