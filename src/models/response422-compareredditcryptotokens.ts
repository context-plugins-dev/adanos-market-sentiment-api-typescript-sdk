import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invalidPeriodErrorDetailVariantLnrlwcSchema,
  type InvalidPeriodErrorDetailVariantLnrlwc,
} from "./invalid-period-error-detail-variant-lnrlwc.js";

export type Response422Compareredditcryptotokens = {
  /** Structured error details */
  detail?: InvalidPeriodErrorDetailVariantLnrlwc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const response422CompareredditcryptotokensSchema: Schema<Response422Compareredditcryptotokens> =
  s.object<Response422Compareredditcryptotokens>(
    {
      detail: s.optional(s.lazy(() => invalidPeriodErrorDetailVariantLnrlwcSchema)),
    },
    { additionalProperties: s.json() },
  );
