import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invalidPeriodErrorDetailVariantLnrlwcSchema,
  type InvalidPeriodErrorDetailVariantLnrlwc,
} from "./invalid-period-error-detail-variant-lnrlwc.js";

/** Error response for invalid period requests (HTTP 422). */
export type InvalidPeriodError = {
  /** Structured error details */
  detail: InvalidPeriodErrorDetailVariantLnrlwc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPeriodErrorSchema: Schema<InvalidPeriodError> = s.object<InvalidPeriodError>(
  {
    detail: invalidPeriodErrorDetailVariantLnrlwcSchema,
  },
  { additionalProperties: s.json() },
);
