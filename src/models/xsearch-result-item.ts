import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countrySchema, type Country } from "./unions/country.js";
import { exchangeSchema, type Exchange } from "./unions/exchange.js";
import { sectorSchema, type Sector } from "./unions/sector.js";
import { type2Schema, type Type2 } from "./unions/type2.js";
import {
  xSearchSummary2InternalSchema,
  xSearchSummary2Schema,
  type XSearchSummary2,
} from "./xsearch-summary2.js";

/** Individual X/Twitter search result item. */
export type XSearchResultItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  name: string;
  /** Asset type (Stock, ETF, etc.) */
  type?: Type2;
  /** Stock exchange */
  exchange?: Exchange;
  /** Industry sector */
  sector?: Sector;
  /** Country of headquarters */
  country?: Country;
  /** Alternative names/aliases */
  aliases?: string[];
  /** Last-7-days X summary for this asset */
  summary: XSearchSummary2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xSearchResultItemProperties: s.Shape<XSearchResultItem> = {
  ticker: s.string(),
  name: s.string(),
  type: s.optional(s.lazy(() => type2Schema)),
  exchange: s.optional(s.lazy(() => exchangeSchema)),
  sector: s.optional(s.lazy(() => sectorSchema)),
  country: s.optional(s.lazy(() => countrySchema)),
  aliases: s.optional(s.array(s.string())),
  summary: xSearchSummary2InternalSchema,
};

export const xSearchResultItemInternalSchema: Schema<XSearchResultItem> = s.object<XSearchResultItem>(
  xSearchResultItemProperties,
  { additionalProperties: s.json() },
);

export const xSearchResultItemSchema: Schema<XSearchResultItem> = s.lazySchema(() =>
  s.object<XSearchResultItem>(
    {
      ...xSearchResultItemProperties,
      summary: xSearchSummary2Schema,
    },
    { additionalProperties: s.json() },
  ),
);
