import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions =
  | InvalidPeriodError
  | HttpValidationError;

export const response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentionsSchema: Schema<Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions> =
  s.of<Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
