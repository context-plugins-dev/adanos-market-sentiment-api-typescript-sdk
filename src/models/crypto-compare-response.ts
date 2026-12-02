import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cryptoCompareTokenItemInternalSchema,
  cryptoCompareTokenItemSchema,
  type CryptoCompareTokenItem,
} from "./crypto-compare-token-item.js";

/** Comparison response for multiple crypto symbols. */
export type CryptoCompareResponse = {
  /** Analysis period in days */
  periodDays: number;
  /** Requested tokens sorted by buzz_score descending */
  tokens: CryptoCompareTokenItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoCompareResponseProperties: s.Shape<CryptoCompareResponse> = {
  periodDays: s.int(),
  tokens: s.array(s.lazy(() => cryptoCompareTokenItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const cryptoCompareResponseInternalSchema: Schema<CryptoCompareResponse> =
  s.object<CryptoCompareResponse>(cryptoCompareResponseProperties, { additionalProperties: s.json() });

export const cryptoCompareResponseSchema: Schema<CryptoCompareResponse> = s.lazySchema(() =>
  s.object<CryptoCompareResponse>(
    {
      ...cryptoCompareResponseProperties,
      tokens: s.array(s.lazy(() => cryptoCompareTokenItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
