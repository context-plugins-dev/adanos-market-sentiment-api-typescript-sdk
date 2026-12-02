import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Deprecated. Prefer bullish_pct with mentions for public analysis; retained for v1 compatibility.
 */
export type PositiveCount = number;

export const positiveCountSchema: Schema<PositiveCount> = s.of<PositiveCount>(s.union([s.int()]));
