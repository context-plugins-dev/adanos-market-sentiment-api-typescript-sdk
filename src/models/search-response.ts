import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchResultItemInternalSchema,
  searchResultItemSchema,
  type SearchResultItem,
} from "./search-result-item.js";

/** Search results for stocks. */
export type SearchResponse = {
  /** Original search query */
  query: string;
  /** Total number of matching results before the limit is applied */
  count: number;
  /** Fixed lookback window used for each summary block */
  periodDays: number;
  /** Top matching stocks capped by the requested limit */
  results: SearchResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchResponseProperties: s.Shape<SearchResponse> = {
  query: s.string(),
  count: s.int(),
  periodDays: s.int(),
  results: s.array(s.lazy(() => searchResultItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const searchResponseInternalSchema: Schema<SearchResponse> = s.object<SearchResponse>(
  searchResponseProperties,
  { additionalProperties: s.json() },
);

export const searchResponseSchema: Schema<SearchResponse> = s.lazySchema(() =>
  s.object<SearchResponse>(
    {
      ...searchResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      results: s.array(s.lazy(() => searchResultItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
