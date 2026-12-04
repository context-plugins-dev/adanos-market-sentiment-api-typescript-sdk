import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bullish mentions */
export type BullishPctNewsCompareStockItem = number;

export const bullishPctNewsCompareStockItemInternalSchema: Schema<BullishPctNewsCompareStockItem> =
  s.of<BullishPctNewsCompareStockItem>(s.union([s.int()]));

export const bullishPctNewsCompareStockItemSchema: Schema<BullishPctNewsCompareStockItem> = s.lazySchema(() =>
  s.of<BullishPctNewsCompareStockItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
