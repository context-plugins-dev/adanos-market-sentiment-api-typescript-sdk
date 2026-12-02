import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Outcome-aware bullish market-direction percentage for this date */
export type BullishPct2 = number;

export const bullishPct2InternalSchema: Schema<BullishPct2> = s.of<BullishPct2>(s.union([s.int()]));

export const bullishPct2Schema: Schema<BullishPct2> = s.lazySchema(() =>
  s.of<BullishPct2>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
