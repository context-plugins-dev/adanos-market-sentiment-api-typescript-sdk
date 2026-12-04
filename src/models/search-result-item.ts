import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stockSearchSummarySearchResultItemInternalSchema,
  stockSearchSummarySearchResultItemSchema,
  type StockSearchSummarySearchResultItem,
} from "./stock-search-summary-search-result-item.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import {
  typeNewsSearchResultItemSchema,
  type TypeNewsSearchResultItem,
} from "./unions/type-news-search-result-item.js";

/** Individual search result item. */
export type SearchResultItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  name: string;
  /** Asset type (Stock, ETF, etc.) */
  type?: TypeNewsSearchResultItem;
  /** Stock exchange (NYSE, NASDAQ, etc.) */
  exchange?: Exchange;
  /** Industry sector */
  sector?: Sector;
  /** Country of headquarters */
  country?: Country;
  /** Alternative names/aliases */
  aliases?: string[];
  /** Last-7-days Reddit summary for this asset */
  summary: StockSearchSummarySearchResultItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchResultItemProperties: s.Shape<SearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => typeNewsSearchResultItemSchema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: stockSearchSummarySearchResultItemInternalSchema,
};

export const searchResultItemInternalSchema: Schema<SearchResultItem> = s.object<SearchResultItem>(
  searchResultItemProperties,
  { additionalProperties: s.json() },
);

export const searchResultItemSchema: Schema<SearchResultItem> = s.lazySchema(() =>
  s.object<SearchResultItem>(
    {
      ...searchResultItemProperties,
      summary: stockSearchSummarySearchResultItemSchema,
    },
    { additionalProperties: s.json() },
  ),
);
