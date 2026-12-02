import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Bullish mention percentage for this date, calculated from positive sentiment-classified mentions
 */
export type BullishPct = number;

export const bullishPctInternalSchema: Schema<BullishPct> = s.of<BullishPct>(s.union([s.int()]));

export const bullishPctSchema: Schema<BullishPct> = s.lazySchema(() =>
  s.of<BullishPct>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
