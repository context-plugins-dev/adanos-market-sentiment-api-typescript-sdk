import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Bullish tweet percentage for this date, calculated from positive sentiment-classified tweets */
export type BullishPctXDailyTrendItem = number;

export const bullishPctXDailyTrendItemInternalSchema: Schema<BullishPctXDailyTrendItem> =
  s.of<BullishPctXDailyTrendItem>(s.union([s.int()]));

export const bullishPctXDailyTrendItemSchema: Schema<BullishPctXDailyTrendItem> = s.lazySchema(() =>
  s.of<BullishPctXDailyTrendItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
