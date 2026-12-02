import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bullish mentions */
export type BullishPct1 = number;

export const bullishPct1InternalSchema: Schema<BullishPct1> = s.of<BullishPct1>(s.union([s.int()]));

export const bullishPct1Schema: Schema<BullishPct1> = s.lazySchema(() =>
  s.of<BullishPct1>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
