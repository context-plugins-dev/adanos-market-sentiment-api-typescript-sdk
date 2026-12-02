import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cryptoSearchItemInternalSchema,
  cryptoSearchItemSchema,
  type CryptoSearchItem,
} from "./crypto-search-item.js";

/** Search response for crypto assets. */
export type CryptoSearchResponse = {
  /** Original search query */
  query: string;
  /** Total number of matching assets before the limit is applied */
  count: number;
  /** Fixed lookback window used for each summary block */
  periodDays: number;
  /** Top matching crypto assets capped by the requested limit */
  results: CryptoSearchItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoSearchResponseProperties: s.Shape<CryptoSearchResponse> = {
  query: s.string(),
  count: s.int(),
  periodDays: s.int(),
  results: s.array(s.lazy(() => cryptoSearchItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const cryptoSearchResponseInternalSchema: Schema<CryptoSearchResponse> =
  s.object<CryptoSearchResponse>(cryptoSearchResponseProperties, { additionalProperties: s.json() });

export const cryptoSearchResponseSchema: Schema<CryptoSearchResponse> = s.lazySchema(() =>
  s.object<CryptoSearchResponse>(
    {
      ...cryptoSearchResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      results: s.array(s.lazy(() => cryptoSearchItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
