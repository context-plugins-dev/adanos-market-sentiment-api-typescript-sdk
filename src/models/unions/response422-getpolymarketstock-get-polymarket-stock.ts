import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetpolymarketstockGetPolymarketStock = InvalidPeriodError | HttpValidationError;

export const response422GetpolymarketstockGetPolymarketStockSchema: Schema<Response422GetpolymarketstockGetPolymarketStock> =
  s.of<Response422GetpolymarketstockGetPolymarketStock>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
