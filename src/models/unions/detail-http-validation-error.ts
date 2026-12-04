import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "../validation-error.js";

/** Validation error details */
export type DetailHttpValidationError = ValidationError[];

export const detailHttpValidationErrorSchema: Schema<DetailHttpValidationError> =
  s.of<DetailHttpValidationError>(s.union([s.array(s.lazy(() => validationErrorSchema))]));
