import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invalidPeriodErrorDetail1Schema,
  type InvalidPeriodErrorDetail1,
} from "./invalid-period-error-detail1.js";

export type Response422Getredditcryptomarketsentiment = {
  /** Structured error details */
  detail?: InvalidPeriodErrorDetail1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const response422GetredditcryptomarketsentimentSchema: Schema<Response422Getredditcryptomarketsentiment> =
  s.object<Response422Getredditcryptomarketsentiment>(
    {
      detail: s.optional(s.lazy(() => invalidPeriodErrorDetail1Schema)),
    },
    { additionalProperties: s.json() },
  );
