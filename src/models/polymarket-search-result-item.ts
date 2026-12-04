import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  polymarketSearchSummaryPolymarketSearchResultItemInternalSchema,
  polymarketSearchSummaryPolymarketSearchResultItemSchema,
  type PolymarketSearchSummaryPolymarketSearchResultItem,
} from "./polymarket-search-summary-polymarket-search-result-item.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import {
  typeNewsSearchResultItemSchema,
  type TypeNewsSearchResultItem,
} from "./unions/type-news-search-result-item.js";

/** Individual Polymarket search result item. */
export type PolymarketSearchResultItem = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF
   * (EWG); the key every Polymarket endpoint accepts
   */
  ticker: string;
  /** Instrument Graph company name; the product name for an ETF */
  name: string;
  /** Instrument Graph asset type: Stock or ETF */
  type?: TypeNewsSearchResultItem;
  /** Exchange of the key's primary listing */
  exchange?: Exchange;
  /** Issuer sector; null for ETFs */
  sector?: Sector;
  /** Issuer country, else the primary listing's country */
  country?: Country;
  /** Instrument Graph names and listing symbols the company is matched by */
  aliases?: string[];
  /** Last-7-days Polymarket summary for this asset */
  summary: PolymarketSearchSummaryPolymarketSearchResultItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketSearchResultItemProperties: s.Shape<PolymarketSearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => typeNewsSearchResultItemSchema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: polymarketSearchSummaryPolymarketSearchResultItemInternalSchema,
};

export const polymarketSearchResultItemInternalSchema: Schema<PolymarketSearchResultItem> =
  s.object<PolymarketSearchResultItem>(polymarketSearchResultItemProperties, {
    additionalProperties: s.json(),
  });

export const polymarketSearchResultItemSchema: Schema<PolymarketSearchResultItem> = s.lazySchema(() =>
  s.object<PolymarketSearchResultItem>(
    {
      ...polymarketSearchResultItemProperties,
      summary: polymarketSearchSummaryPolymarketSearchResultItemSchema,
    },
    { additionalProperties: s.json() },
  ),
);
