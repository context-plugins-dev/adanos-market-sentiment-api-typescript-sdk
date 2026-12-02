import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Deprecated. Prefer bullish_pct, bearish_pct and mentions for public analysis; retained for v1
 * compatibility.
 */
export type NeutralCount = number;

export const neutralCountSchema: Schema<NeutralCount> = s.of<NeutralCount>(s.union([s.int()]));
