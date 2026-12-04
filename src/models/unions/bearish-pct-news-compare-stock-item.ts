import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bearish mentions */
export type BearishPctNewsCompareStockItem = number;

export const bearishPctNewsCompareStockItemInternalSchema: Schema<BearishPctNewsCompareStockItem> =
  s.of<BearishPctNewsCompareStockItem>(s.union([s.int()]));

export const bearishPctNewsCompareStockItemSchema: Schema<BearishPctNewsCompareStockItem> = s.lazySchema(() =>
  s.of<BearishPctNewsCompareStockItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
