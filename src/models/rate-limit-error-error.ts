import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rateLimitErrorDetailVariantUmschpSchema,
  type RateLimitErrorDetailVariantUmschp,
} from "./rate-limit-error-detail-variant-umschp.js";

/** Error response for rate-limit exceeded responses. */
export type RateLimitErrorError = {
  /** Structured rate-limit details */
  detail: RateLimitErrorDetailVariantUmschp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateLimitErrorErrorSchema: Schema<RateLimitErrorError> = s.object<RateLimitErrorError>(
  {
    detail: rateLimitErrorDetailVariantUmschpSchema,
  },
  { additionalProperties: s.json() },
);
