import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invalidPeriodErrorDetail1Schema,
  type InvalidPeriodErrorDetail1,
} from "./invalid-period-error-detail1.js";

export type Response422Compareredditcryptotokens = {
  /** Structured error details */
  detail?: InvalidPeriodErrorDetail1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const response422CompareredditcryptotokensSchema: Schema<Response422Compareredditcryptotokens> =
  s.object<Response422Compareredditcryptotokens>(
    {
      detail: s.optional(s.lazy(() => invalidPeriodErrorDetail1Schema)),
    },
    { additionalProperties: s.json() },
  );
