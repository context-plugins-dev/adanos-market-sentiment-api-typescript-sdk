import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GettrendingcountriesGetTrendingCountries = InvalidPeriodError | HttpValidationError;

export const response422GettrendingcountriesGetTrendingCountriesSchema: Schema<Response422GettrendingcountriesGetTrendingCountries> =
  s.of<Response422GettrendingcountriesGetTrendingCountries>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
