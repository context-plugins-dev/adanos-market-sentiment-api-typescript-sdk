import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Market end timestamp when available. Unlike summary `top_mentions`, raw rows preserve the full
 * timestamp from the stored snapshot.
 */
export type EndDate = Date;

export const endDateSchema: Schema<EndDate> = s.of<EndDate>(s.union([s.dateTime()]));
