import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailSchema, type Detail } from "./unions/detail.js";

/** FastAPI/Pydantic validation error response. */
export type HttpValidationError = {
  /** Validation error details */
  detail?: Detail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpValidationErrorSchema: Schema<HttpValidationError> = s.object<HttpValidationError>(
  {
    detail: s.optional(s.lazy(() => detailSchema)),
  },
  { additionalProperties: s.json() },
);
