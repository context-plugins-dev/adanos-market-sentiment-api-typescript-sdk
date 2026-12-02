import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateLimitErrorDetail2Schema, type RateLimitErrorDetail2 } from "./rate-limit-error-detail2.js";

/** Error response for rate-limit exceeded responses. */
export type RateLimitErrorError = {
  /** Structured rate-limit details */
  detail: RateLimitErrorDetail2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateLimitErrorErrorSchema: Schema<RateLimitErrorError> = s.object<RateLimitErrorError>(
  {
    detail: rateLimitErrorDetail2Schema,
  },
  { additionalProperties: s.json() },
);
