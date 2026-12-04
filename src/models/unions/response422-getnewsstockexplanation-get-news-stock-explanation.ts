import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetnewsstockexplanationGetNewsStockExplanation =
  | InvalidPeriodError
  | HttpValidationError;

export const response422GetnewsstockexplanationGetNewsStockExplanationSchema: Schema<Response422GetnewsstockexplanationGetNewsStockExplanation> =
  s.of<Response422GetnewsstockexplanationGetNewsStockExplanation>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
