import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422GetxstockexplanationGetXStockExplanation = InvalidPeriodError | HttpValidationError;

export const response422GetxstockexplanationGetXStockExplanationSchema: Schema<Response422GetxstockexplanationGetXStockExplanation> =
  s.of<Response422GetxstockexplanationGetXStockExplanation>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
