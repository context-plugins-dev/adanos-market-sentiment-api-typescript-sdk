import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment (-1 to +1, null if no mentions) */
export type SentimentScoreCompareStockItem = number;

export const sentimentScoreCompareStockItemInternalSchema: Schema<SentimentScoreCompareStockItem> =
  s.of<SentimentScoreCompareStockItem>(s.union([s.float64()]));

export const sentimentScoreCompareStockItemSchema: Schema<SentimentScoreCompareStockItem> = s.lazySchema(() =>
  s.of<SentimentScoreCompareStockItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
