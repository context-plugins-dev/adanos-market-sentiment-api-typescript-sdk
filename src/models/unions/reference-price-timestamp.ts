import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Timestamp for `reference_price` when available */
export type ReferencePriceTimestamp = Date;

export const referencePriceTimestampSchema: Schema<ReferencePriceTimestamp> = s.of<ReferencePriceTimestamp>(
  s.union([s.dateTime()]),
);
