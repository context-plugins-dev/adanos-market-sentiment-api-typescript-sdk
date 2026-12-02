import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cryptoSearchSummary2InternalSchema,
  cryptoSearchSummary2Schema,
  type CryptoSearchSummary2,
} from "./crypto-search-summary2.js";
import { marketCapRankSchema, type MarketCapRank } from "./unions/market-cap-rank.js";
import { marketCapUsdSchema, type MarketCapUsd } from "./unions/market-cap-usd.js";

/** Single search result for crypto reference data. */
export type CryptoSearchItem = {
  symbol: string;
  name: string;
  marketCapRank?: MarketCapRank;
  marketCapUsd?: MarketCapUsd;
  aliases?: string[];
  /** Last-7-days Reddit summary for this asset */
  summary: CryptoSearchSummary2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoSearchItemProperties: s.Shape<CryptoSearchItem> = {
  symbol: s.string(),
  name: s.string(),
  marketCapRank: s.optional(s.lazy(() => marketCapRankSchema)),
  marketCapUsd: s.optional(s.lazy(() => marketCapUsdSchema)),
  aliases: s.optional(s.array(s.string())),
  summary: cryptoSearchSummary2InternalSchema,
  _keysMap: {
    marketCapRank: "market_cap_rank",
    marketCapUsd: "market_cap_usd",
  },
};

export const cryptoSearchItemInternalSchema: Schema<CryptoSearchItem> = s.object<CryptoSearchItem>(
  cryptoSearchItemProperties,
  { additionalProperties: s.json() },
);

export const cryptoSearchItemSchema: Schema<CryptoSearchItem> = s.lazySchema(() =>
  s.object<CryptoSearchItem>(
    {
      ...cryptoSearchItemProperties,
      summary: cryptoSearchSummary2Schema,
    },
    { additionalProperties: s.json() },
  ),
);
