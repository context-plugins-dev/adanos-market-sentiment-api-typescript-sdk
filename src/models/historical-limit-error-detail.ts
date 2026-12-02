import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enforcedQuantitySchema, type EnforcedQuantity } from "./unions/enforced-quantity.js";

/** Structured error detail for historical data limit exceeded. */
export type HistoricalLimitErrorDetail = {
  /** Error type identifier */
  error: string;
  /** Human-readable error message */
  message: string;
  /** Number of days requested */
  requestedDays: number;
  /** Quantity checked against the account tier limit */
  enforcedQuantity?: EnforcedQuantity;
  /** Maximum days allowed for account tier */
  maxDays: number;
  /** User's account type (free, hobby, professional, premium) */
  accountType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalLimitErrorDetailSchema: Schema<HistoricalLimitErrorDetail> =
  s.object<HistoricalLimitErrorDetail>(
    {
      error: s.string(),
      message: s.string(),
      requestedDays: s.int(),
      enforcedQuantity: s.optional(s.lazy(() => enforcedQuantitySchema)),
      maxDays: s.int(),
      accountType: s.string(),
      _keysMap: {
        requestedDays: "requested_days",
        enforcedQuantity: "enforced_quantity",
        maxDays: "max_days",
        accountType: "account_type",
      },
    },
    { additionalProperties: s.json() },
  );
