import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailSchema, type Detail } from "./unions/detail.js";

/** FastAPI/Pydantic validation error response. */
export type HttpValidationErrorError = {
  /** Validation error details */
  detail?: Detail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpValidationErrorErrorSchema: Schema<HttpValidationErrorError> =
  s.object<HttpValidationErrorError>(
    {
      detail: s.optional(s.lazy(() => detailSchema)),
    },
    { additionalProperties: s.json() },
  );
