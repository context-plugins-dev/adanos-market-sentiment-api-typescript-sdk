import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Bullish mention percentage for the day, calculated from positive sentiment-classified mentions
 */
export type BullishPctCryptoDailyTrendItem = number;

export const bullishPctCryptoDailyTrendItemInternalSchema: Schema<BullishPctCryptoDailyTrendItem> =
  s.of<BullishPctCryptoDailyTrendItem>(s.union([s.int()]));

export const bullishPctCryptoDailyTrendItemSchema: Schema<BullishPctCryptoDailyTrendItem> = s.lazySchema(() =>
  s.of<BullishPctCryptoDailyTrendItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
