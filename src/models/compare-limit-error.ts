import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compareLimitErrorDetail1Schema,
  type CompareLimitErrorDetail1,
} from "./compare-limit-error-detail1.js";

/** Error response for compare item-count violations (HTTP 400). */
export type CompareLimitError = {
  /** Structured error details */
  detail: CompareLimitErrorDetail1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compareLimitErrorSchema: Schema<CompareLimitError> = s.object<CompareLimitError>(
  {
    detail: compareLimitErrorDetail1Schema,
  },
  { additionalProperties: s.json() },
);
