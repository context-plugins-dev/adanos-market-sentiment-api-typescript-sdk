import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compareLimitErrorDetailVariantDbnxteSchema,
  type CompareLimitErrorDetailVariantDbnxte,
} from "./compare-limit-error-detail-variant-dbnxte.js";

/** Error response for compare item-count violations (HTTP 400). */
export type CompareLimitErrorError = {
  /** Structured error details */
  detail: CompareLimitErrorDetailVariantDbnxte;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compareLimitErrorErrorSchema: Schema<CompareLimitErrorError> = s.object<CompareLimitErrorError>(
  {
    detail: compareLimitErrorDetailVariantDbnxteSchema,
  },
  { additionalProperties: s.json() },
);
