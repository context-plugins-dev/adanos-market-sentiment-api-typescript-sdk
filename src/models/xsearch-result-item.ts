import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import {
  typeNewsSearchResultItemSchema,
  type TypeNewsSearchResultItem,
} from "./unions/type-news-search-result-item.js";
import {
  xSearchSummaryXSearchResultItemInternalSchema,
  xSearchSummaryXSearchResultItemSchema,
  type XSearchSummaryXSearchResultItem,
} from "./xsearch-summary-xsearch-result-item.js";

/** Individual X/Twitter search result item. */
export type XSearchResultItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  name: string;
  /** Asset type (Stock, ETF, etc.) */
  type?: TypeNewsSearchResultItem;
  /** Stock exchange */
  exchange?: Exchange;
  /** Industry sector */
  sector?: Sector;
  /** Country of headquarters */
  country?: Country;
  /** Alternative names/aliases */
  aliases?: string[];
  /** Last-7-days X summary for this asset */
  summary: XSearchSummaryXSearchResultItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xSearchResultItemProperties: s.Shape<XSearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => typeNewsSearchResultItemSchema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: xSearchSummaryXSearchResultItemInternalSchema,
};

export const xSearchResultItemInternalSchema: Schema<XSearchResultItem> = s.object<XSearchResultItem>(
  xSearchResultItemProperties,
  { additionalProperties: s.json() },
);

export const xSearchResultItemSchema: Schema<XSearchResultItem> = s.lazySchema(() =>
  s.object<XSearchResultItem>(
    {
      ...xSearchResultItemProperties,
      summary: xSearchSummaryXSearchResultItemSchema,
    },
    { additionalProperties: s.json() },
  ),
);
