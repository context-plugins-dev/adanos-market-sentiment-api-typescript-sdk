import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { trendSchema, type Trend } from "../trend.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and
 * source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
 * Null when no qualifying news data exists.
 */
export type TrendNewsCompareStockItem = Trend;

export const trendNewsCompareStockItemSchema: Schema<TrendNewsCompareStockItem> =
  s.of<TrendNewsCompareStockItem>(s.union([s.lazy(() => trendSchema)]));
