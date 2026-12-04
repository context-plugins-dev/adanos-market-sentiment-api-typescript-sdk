import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz Score (0-100). Asymptotic scaling above 50. */
export type BuzzScoreCompareStockItem = number;

export const buzzScoreCompareStockItemInternalSchema: Schema<BuzzScoreCompareStockItem> =
  s.of<BuzzScoreCompareStockItem>(s.union([s.float64()]));

export const buzzScoreCompareStockItemSchema: Schema<BuzzScoreCompareStockItem> = s.lazySchema(() =>
  s.of<BuzzScoreCompareStockItem>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
