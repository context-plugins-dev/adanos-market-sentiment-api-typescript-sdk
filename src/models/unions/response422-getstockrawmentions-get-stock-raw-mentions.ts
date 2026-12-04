import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetstockrawmentionsGetStockRawMentions = InvalidPeriodError | HttpValidationError;

export const response422GetstockrawmentionsGetStockRawMentionsSchema: Schema<Response422GetstockrawmentionsGetStockRawMentions> =
  s.of<Response422GetstockrawmentionsGetStockRawMentions>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
