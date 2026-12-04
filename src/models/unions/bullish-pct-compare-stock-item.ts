import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bullish mentions */
export type BullishPctCompareStockItem = number;

export const bullishPctCompareStockItemInternalSchema: Schema<BullishPctCompareStockItem> =
  s.of<BullishPctCompareStockItem>(s.union([s.int()]));

export const bullishPctCompareStockItemSchema: Schema<BullishPctCompareStockItem> = s.lazySchema(() =>
  s.of<BullishPctCompareStockItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
