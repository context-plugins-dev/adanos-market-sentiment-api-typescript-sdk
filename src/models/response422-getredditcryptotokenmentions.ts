import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invalidPeriodErrorDetailVariantLnrlwcSchema,
  type InvalidPeriodErrorDetailVariantLnrlwc,
} from "./invalid-period-error-detail-variant-lnrlwc.js";

export type Response422Getredditcryptotokenmentions = {
  /** Structured error details */
  detail?: InvalidPeriodErrorDetailVariantLnrlwc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const response422GetredditcryptotokenmentionsSchema: Schema<Response422Getredditcryptotokenmentions> =
  s.object<Response422Getredditcryptotokenmentions>(
    {
      detail: s.optional(s.lazy(() => invalidPeriodErrorDetailVariantLnrlwcSchema)),
    },
    { additionalProperties: s.json() },
  );
