import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bearish mentions */
export type BearishPctCompareStockItem = number;

export const bearishPctCompareStockItemInternalSchema: Schema<BearishPctCompareStockItem> =
  s.of<BearishPctCompareStockItem>(s.union([s.int()]));

export const bearishPctCompareStockItemSchema: Schema<BearishPctCompareStockItem> = s.lazySchema(() =>
  s.of<BearishPctCompareStockItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
