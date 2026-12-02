import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  newsSearchSummary1InternalSchema,
  newsSearchSummary1Schema,
  type NewsSearchSummary1,
} from "./news-search-summary1.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import { type2Schema, type Type2 } from "./unions/type2.js";

/** Individual news search result item. */
export type NewsSearchResultItem = {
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
  /**
   * Configured News graph matching terms, including terms with no mentions in the summary window;
   * article acceptance also depends on worker safety and context checks
   */
  aliases?: string[];
  /** Last-7-days news summary for this asset */
  summary: NewsSearchSummary1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsSearchResultItemProperties: s.Shape<NewsSearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => type2Schema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: newsSearchSummary1InternalSchema,
};

export const newsSearchResultItemInternalSchema: Schema<NewsSearchResultItem> =
  s.object<NewsSearchResultItem>(newsSearchResultItemProperties, { additionalProperties: s.json() });

export const newsSearchResultItemSchema: Schema<NewsSearchResultItem> = s.lazySchema(() =>
  s.object<NewsSearchResultItem>(
    {
      ...newsSearchResultItemProperties,
      summary: newsSearchSummary1Schema,
    },
    { additionalProperties: s.json() },
  ),
);
