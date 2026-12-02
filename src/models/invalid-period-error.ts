import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invalidPeriodErrorDetail1Schema,
  type InvalidPeriodErrorDetail1,
} from "./invalid-period-error-detail1.js";

/** Error response for invalid period requests (HTTP 422). */
export type InvalidPeriodError = {
  /** Structured error details */
  detail: InvalidPeriodErrorDetail1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPeriodErrorSchema: Schema<InvalidPeriodError> = s.object<InvalidPeriodError>(
  {
    detail: invalidPeriodErrorDetail1Schema,
  },
  { additionalProperties: s.json() },
);
