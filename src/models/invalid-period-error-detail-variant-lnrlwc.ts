import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availableSinceSchema, type AvailableSince } from "./unions/available-since.js";
import { fieldSchema, type Field } from "./unions/field.js";
import { maxDaysSchema, type MaxDays } from "./unions/max-days.js";
import { periodFromSchema, type PeriodFrom } from "./unions/period-from.js";
import { periodToSchema, type PeriodTo } from "./unions/period-to.js";
import { platformSchema, type Platform } from "./unions/platform.js";
import { requestedDaysSchema, type RequestedDays } from "./unions/requested-days.js";
import { retentionFromSchema, type RetentionFrom } from "./unions/retention-from.js";
import { todaySchema, type Today } from "./unions/today.js";
import { valueSchema, type Value } from "./unions/value.js";

/** Structured error details */
export type InvalidPeriodErrorDetailVariantLnrlwc = {
  /** Error type identifier */
  error: string;
  /** Human-readable error message */
  message: string;
  /** Invalid query parameter name */
  field?: Field;
  /** Invalid query parameter value */
  value?: Value;
  /** Current UTC date used for validation */
  today?: Today;
  /** Resolved inclusive UTC start date */
  periodFrom?: PeriodFrom;
  /** Resolved inclusive UTC end date */
  periodTo?: PeriodTo;
  /** Earliest public data date for the platform */
  availableSince?: AvailableSince;
  /** Earliest date retained for the endpoint */
  retentionFrom?: RetentionFrom;
  /** Number of days requested */
  requestedDays?: RequestedDays;
  /** Maximum days accepted by the endpoint */
  maxDays?: MaxDays;
  /** Platform identifier */
  platform?: Platform;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPeriodErrorDetailVariantLnrlwcSchema: Schema<InvalidPeriodErrorDetailVariantLnrlwc> =
  s.object<InvalidPeriodErrorDetailVariantLnrlwc>(
    {
      error: s.string(),
      message: s.string(),
      field: s.optional(s.lazy(() => fieldSchema)),
      value: s.optional(s.lazy(() => valueSchema)),
      today: s.optional(s.lazy(() => todaySchema)),
      periodFrom: s.optional(s.lazy(() => periodFromSchema)),
      periodTo: s.optional(s.lazy(() => periodToSchema)),
      availableSince: s.optional(s.lazy(() => availableSinceSchema)),
      retentionFrom: s.optional(s.lazy(() => retentionFromSchema)),
      requestedDays: s.optional(s.lazy(() => requestedDaysSchema)),
      maxDays: s.optional(s.lazy(() => maxDaysSchema)),
      platform: s.optional(s.lazy(() => platformSchema)),
      _keysMap: {
        periodFrom: "period_from",
        periodTo: "period_to",
        availableSince: "available_since",
        retentionFrom: "retention_from",
        requestedDays: "requested_days",
        maxDays: "max_days",
      },
    },
    { additionalProperties: s.json() },
  );
