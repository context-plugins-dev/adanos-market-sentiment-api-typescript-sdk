import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  polymarketSearchResultItemInternalSchema,
  polymarketSearchResultItemSchema,
  type PolymarketSearchResultItem,
} from "./polymarket-search-result-item.js";

/** Search results for Polymarket stocks. */
export type PolymarketSearchResponse = {
  /** Original search query */
  query: string;
  /** Total number of matching results before the limit is applied */
  count: number;
  /** Fixed lookback window used for each summary block */
  periodDays: number;
  /** Top matching stocks capped by the requested limit */
  results: PolymarketSearchResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketSearchResponseProperties: s.Shape<PolymarketSearchResponse> = {
  query: s.string(),
  count: s.int(),
  periodDays: s.int(),
  results: s.array(s.lazy(() => polymarketSearchResultItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const polymarketSearchResponseInternalSchema: Schema<PolymarketSearchResponse> =
  s.object<PolymarketSearchResponse>(polymarketSearchResponseProperties, { additionalProperties: s.json() });

export const polymarketSearchResponseSchema: Schema<PolymarketSearchResponse> = s.lazySchema(() =>
  s.object<PolymarketSearchResponse>(
    {
      ...polymarketSearchResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      results: s.array(s.lazy(() => polymarketSearchResultItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
