import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  newsSearchResultItemInternalSchema,
  newsSearchResultItemSchema,
  type NewsSearchResultItem,
} from "./news-search-result-item.js";

/** Search response for news assets. */
export type NewsSearchResponse = {
  /** Original search query */
  query: string;
  /** Total number of matching results before the limit is applied */
  count: number;
  /** Fixed lookback window used for each summary block */
  periodDays: number;
  /** Top matching stocks capped by the requested limit */
  results: NewsSearchResultItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsSearchResponseProperties: s.Shape<NewsSearchResponse> = {
  query: s.string(),
  count: s.int(),
  periodDays: s.int(),
  results: s.array(s.lazy(() => newsSearchResultItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const newsSearchResponseInternalSchema: Schema<NewsSearchResponse> = s.object<NewsSearchResponse>(
  newsSearchResponseProperties,
  { additionalProperties: s.json() },
);

export const newsSearchResponseSchema: Schema<NewsSearchResponse> = s.lazySchema(() =>
  s.object<NewsSearchResponse>(
    {
      ...newsSearchResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      results: s.array(s.lazy(() => newsSearchResultItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
