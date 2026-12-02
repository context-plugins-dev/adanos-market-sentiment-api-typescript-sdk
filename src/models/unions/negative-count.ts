import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Deprecated. Prefer bearish_pct with mentions for public analysis; retained for v1 compatibility.
 */
export type NegativeCount = number;

export const negativeCountSchema: Schema<NegativeCount> = s.of<NegativeCount>(s.union([s.int()]));
