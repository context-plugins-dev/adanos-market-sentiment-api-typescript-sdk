import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment (-1 to +1, null if no mentions) */
export type SentimentScoreNewsCompareStockItem = number;

export const sentimentScoreNewsCompareStockItemInternalSchema: Schema<SentimentScoreNewsCompareStockItem> =
  s.of<SentimentScoreNewsCompareStockItem>(s.union([s.float64()]));

export const sentimentScoreNewsCompareStockItemSchema: Schema<SentimentScoreNewsCompareStockItem> =
  s.lazySchema(() =>
    s.of<SentimentScoreNewsCompareStockItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
