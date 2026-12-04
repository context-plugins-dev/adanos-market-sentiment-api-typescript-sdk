import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Outcome-aware bullish market-direction percentage for this date */
export type BullishPctPolymarketDailyTrendItem = number;

export const bullishPctPolymarketDailyTrendItemInternalSchema: Schema<BullishPctPolymarketDailyTrendItem> =
  s.of<BullishPctPolymarketDailyTrendItem>(s.union([s.int()]));

export const bullishPctPolymarketDailyTrendItemSchema: Schema<BullishPctPolymarketDailyTrendItem> =
  s.lazySchema(() =>
    s.of<BullishPctPolymarketDailyTrendItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
  );
