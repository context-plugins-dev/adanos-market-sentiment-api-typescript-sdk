import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compareStockItemInternalSchema,
  compareStockItemSchema,
  type CompareStockItem,
} from "./compare-stock-item.js";

/** Comparison of multiple stocks. */
export type CompareResponse = {
  /** Analysis period in days */
  periodDays: number;
  /** Stocks sorted by buzz_score descending */
  stocks: CompareStockItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const compareResponseProperties: s.Shape<CompareResponse> = {
  periodDays: s.int(),
  stocks: s.array(s.lazy(() => compareStockItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const compareResponseInternalSchema: Schema<CompareResponse> = s.object<CompareResponse>(
  compareResponseProperties,
  { additionalProperties: s.json() },
);

export const compareResponseSchema: Schema<CompareResponse> = s.lazySchema(() =>
  s.object<CompareResponse>(
    {
      ...compareResponseProperties,
      stocks: s.array(s.lazy(() => compareStockItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
