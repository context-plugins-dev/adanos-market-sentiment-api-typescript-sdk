import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetnewsstockmentionsGetNewsStockMentions = InvalidPeriodError | HttpValidationError;

export const response422GetnewsstockmentionsGetNewsStockMentionsSchema: Schema<Response422GetnewsstockmentionsGetNewsStockMentions> =
  s.of<Response422GetnewsstockmentionsGetNewsStockMentions>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
