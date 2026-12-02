import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  polymarketCompareStockItemInternalSchema,
  polymarketCompareStockItemSchema,
  type PolymarketCompareStockItem,
} from "./polymarket-compare-stock-item.js";

/** Response for compare endpoint. */
export type PolymarketCompareResponse = {
  /** Analysis period in days */
  periodDays: number;
  /** Stocks sorted by buzz_score descending */
  stocks: PolymarketCompareStockItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketCompareResponseProperties: s.Shape<PolymarketCompareResponse> = {
  periodDays: s.int(),
  stocks: s.array(s.lazy(() => polymarketCompareStockItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const polymarketCompareResponseInternalSchema: Schema<PolymarketCompareResponse> =
  s.object<PolymarketCompareResponse>(polymarketCompareResponseProperties, {
    additionalProperties: s.json(),
  });

export const polymarketCompareResponseSchema: Schema<PolymarketCompareResponse> = s.lazySchema(() =>
  s.object<PolymarketCompareResponse>(
    {
      ...polymarketCompareResponseProperties,
      periodDays: s.int().check(s.gte(1), s.lte(365)),
      stocks: s.array(s.lazy(() => polymarketCompareStockItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
