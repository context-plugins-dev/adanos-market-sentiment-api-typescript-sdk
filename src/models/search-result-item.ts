import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stockSearchSummary2InternalSchema,
  stockSearchSummary2Schema,
  type StockSearchSummary2,
} from "./stock-search-summary2.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import { type2Schema, type Type2 } from "./unions/type2.js";

/** Individual search result item. */
export type SearchResultItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  name: string;
  /** Asset type (Stock, ETF, etc.) */
  type?: Type2;
  /** Stock exchange (NYSE, NASDAQ, etc.) */
  exchange?: Exchange;
  /** Industry sector */
  sector?: Sector;
  /** Country of headquarters */
  country?: Country;
  /** Alternative names/aliases */
  aliases?: string[];
  /** Last-7-days Reddit summary for this asset */
  summary: StockSearchSummary2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchResultItemProperties: s.Shape<SearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => type2Schema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: stockSearchSummary2InternalSchema,
};

export const searchResultItemInternalSchema: Schema<SearchResultItem> = s.object<SearchResultItem>(
  searchResultItemProperties,
  { additionalProperties: s.json() },
);

export const searchResultItemSchema: Schema<SearchResultItem> = s.lazySchema(() =>
  s.object<SearchResultItem>(
    {
      ...searchResultItemProperties,
      summary: stockSearchSummary2Schema,
    },
    { additionalProperties: s.json() },
  ),
);
