import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  newsCompareStockItemInternalSchema,
  newsCompareStockItemSchema,
  type NewsCompareStockItem,
} from "./news-compare-stock-item.js";

/** Comparison of multiple stocks in news. */
export type NewsCompareResponse = {
  /** Analysis period in days */
  periodDays: number;
  /** Stocks sorted by buzz_score descending */
  stocks: NewsCompareStockItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsCompareResponseProperties: s.Shape<NewsCompareResponse> = {
  periodDays: s.int(),
  stocks: s.array(s.lazy(() => newsCompareStockItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const newsCompareResponseInternalSchema: Schema<NewsCompareResponse> = s.object<NewsCompareResponse>(
  newsCompareResponseProperties,
  { additionalProperties: s.json() },
);

export const newsCompareResponseSchema: Schema<NewsCompareResponse> = s.lazySchema(() =>
  s.object<NewsCompareResponse>(
    {
      ...newsCompareResponseProperties,
      stocks: s.array(s.lazy(() => newsCompareStockItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
