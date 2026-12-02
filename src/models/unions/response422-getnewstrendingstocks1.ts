import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import { invalidPeriodErrorSchema, type InvalidPeriodError } from "../invalid-period-error.js";

export type Response422Getnewstrendingstocks1 = InvalidPeriodError | HttpValidationError;

export const response422Getnewstrendingstocks1Schema: Schema<Response422Getnewstrendingstocks1> =
  s.of<Response422Getnewstrendingstocks1>(
    s.union([s.lazy(() => invalidPeriodErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
