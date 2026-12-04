import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  newsSearchSummaryNewsSearchResultItemInternalSchema,
  newsSearchSummaryNewsSearchResultItemSchema,
  type NewsSearchSummaryNewsSearchResultItem,
} from "./news-search-summary-news-search-result-item.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import {
  typeNewsSearchResultItemSchema,
  type TypeNewsSearchResultItem,
} from "./unions/type-news-search-result-item.js";

/** Individual news search result item. */
export type NewsSearchResultItem = {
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
  /**
   * Configured News graph matching terms, including terms with no mentions in the summary window;
   * article acceptance also depends on worker safety and context checks
   */
  aliases?: string[];
  /** Last-7-days news summary for this asset */
  summary: NewsSearchSummaryNewsSearchResultItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsSearchResultItemProperties: s.Shape<NewsSearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => typeNewsSearchResultItemSchema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: newsSearchSummaryNewsSearchResultItemInternalSchema,
};

export const newsSearchResultItemInternalSchema: Schema<NewsSearchResultItem> =
  s.object<NewsSearchResultItem>(newsSearchResultItemProperties, { additionalProperties: s.json() });

export const newsSearchResultItemSchema: Schema<NewsSearchResultItem> = s.lazySchema(() =>
  s.object<NewsSearchResultItem>(
    {
      ...newsSearchResultItemProperties,
      summary: newsSearchSummaryNewsSearchResultItemSchema,
    },
    { additionalProperties: s.json() },
  ),
);
