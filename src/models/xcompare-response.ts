import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  xCompareStockItemInternalSchema,
  xCompareStockItemSchema,
  type XCompareStockItem,
} from "./xcompare-stock-item.js";

/** Comparison response for multiple X/Twitter stocks. */
export type XCompareResponse = {
  /** Analysis period in days */
  periodDays: number;
  /** Stocks sorted by buzz_score descending */
  stocks: XCompareStockItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xCompareResponseProperties: s.Shape<XCompareResponse> = {
  periodDays: s.int(),
  stocks: s.array(s.lazy(() => xCompareStockItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const xCompareResponseInternalSchema: Schema<XCompareResponse> = s.object<XCompareResponse>(
  xCompareResponseProperties,
  { additionalProperties: s.json() },
);

export const xCompareResponseSchema: Schema<XCompareResponse> = s.lazySchema(() =>
  s.object<XCompareResponse>(
    {
      ...xCompareResponseProperties,
      stocks: s.array(s.lazy(() => xCompareStockItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
