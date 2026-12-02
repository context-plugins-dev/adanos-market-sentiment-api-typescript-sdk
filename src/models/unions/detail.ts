import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "../validation-error.js";

/** Validation error details */
export type Detail = ValidationError[];

export const detailSchema: Schema<Detail> = s.of<Detail>(
  s.union([s.array(s.lazy(() => validationErrorSchema))]),
);
