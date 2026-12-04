import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./unions/contact.js";
import { limitSchema, type Limit } from "./unions/limit.js";
import { remainingSchema, type Remaining } from "./unions/remaining.js";
import { resetAtSchema, type ResetAt } from "./unions/reset-at.js";
import { usedSchema, type Used } from "./unions/used.js";

/** Structured rate-limit details */
export type RateLimitErrorDetailVariantUmschp = {
  /** Error type identifier */
  error: string;
  /** Human-readable error message */
  message: string;
  /** Applied request limit for the window */
  limit?: Limit;
  /** Requests used in the current window */
  used?: Used;
  /** Requests remaining in the current window */
  remaining?: Remaining;
  /** Resolved account type or fallback tier */
  accountType: string;
  /** ISO 8601 timestamp when the current window resets */
  resetAt?: ResetAt;
  /** Plan or support URL for resolving the limit */
  contact?: Contact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateLimitErrorDetailVariantUmschpSchema: Schema<RateLimitErrorDetailVariantUmschp> =
  s.object<RateLimitErrorDetailVariantUmschp>(
    {
      error: s.string(),
      message: s.string(),
      limit: s.optional(s.lazy(() => limitSchema)),
      used: s.optional(s.lazy(() => usedSchema)),
      remaining: s.optional(s.lazy(() => remainingSchema)),
      accountType: s.string(),
      resetAt: s.optional(s.lazy(() => resetAtSchema)),
      contact: s.optional(s.lazy(() => contactSchema)),
      _keysMap: {
        accountType: "account_type",
        resetAt: "reset_at",
      },
    },
    { additionalProperties: s.json() },
  );
