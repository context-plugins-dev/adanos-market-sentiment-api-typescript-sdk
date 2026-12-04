import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz Score (0-100). Asymptotic scaling above 50. */
export type BuzzScoreNewsCompareStockItem = number;

export const buzzScoreNewsCompareStockItemInternalSchema: Schema<BuzzScoreNewsCompareStockItem> =
  s.of<BuzzScoreNewsCompareStockItem>(s.union([s.float64()]));

export const buzzScoreNewsCompareStockItemSchema: Schema<BuzzScoreNewsCompareStockItem> = s.lazySchema(() =>
  s.of<BuzzScoreNewsCompareStockItem>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
